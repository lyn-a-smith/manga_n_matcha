/* ============================================================
   Manga & Matcha — checkout page (Sprint 1, US3)
   Pickup vs shipping, live totals (free pickup = $0 shipping),
   test-mode payment with validation, then an order number and
   a simulated email receipt (US3 acceptance criteria).
   ============================================================ */

(function () {
  const SHIPPING_FLAT = 4.99;
  const cart = mmLoadCart();

  /* No cart, no checkout — send shoppers back gently. */
  if (cart.length === 0) {
    window.location.replace("cart.html");
    return;
  }

  /* ---- pickup time slots (store hours 8am–10pm, every 30 min) ---- */
  const pickupSelect = document.getElementById("pickupTime");
  const slots = [];
  for (let h = 8; h <= 21; h++) {
    ["00", "30"].forEach(function (m) {
      const hour12 = ((h + 11) % 12) + 1;
      const ampm = h < 12 ? "AM" : "PM";
      slots.push(hour12 + ":" + m + " " + ampm);
    });
  }
  slots.push("10:00 PM");
  slots.forEach(function (s) {
    pickupSelect.insertAdjacentHTML("beforeend", '<option value="' + s + '">' + s + "</option>");
  });

  /* ---- summary rendering ---- */
  function lineLabel(line) {
    if (line.kind === "drink") {
      const d = mmFindDrink(line.id);
      return (d ? d.name : "Drink") + " 🍵";
    }
    const b = mmFindBook(line.id);
    const fmt = line.format === "hardcover" ? "Hardcover" : "Paperback";
    return (b ? mmBookTitle(b) + " Vol. " + b.volume : "Book") + " (" + fmt + ")";
  }

  function selectedMethod() {
    return document.getElementById("fulfillShipping").checked ? "shipping" : "pickup";
  }

  function renderSummary() {
    const linesEl = document.getElementById("summaryLines");
    linesEl.innerHTML = cart.map(function (line) {
      return (
        '<div class="d-flex justify-content-between mm-sumline">' +
          "<span>" + line.qty + " × " + lineLabel(line) + "</span>" +
          "<span>" + mmMoney(mmLinePrice(line) * line.qty) + "</span>" +
        "</div>"
      );
    }).join("");

    const subtotal = mmCartSubtotal(cart);
    const shipping = selectedMethod() === "shipping" ? SHIPPING_FLAT : 0;

    document.getElementById("sumSubtotal").textContent = mmMoney(subtotal);
    document.getElementById("sumShipping").textContent = shipping === 0 ? "FREE" : mmMoney(shipping);
    document.getElementById("sumTotal").textContent = mmMoney(subtotal + shipping);
  }

  /* ---- toggle pickup time vs address fields ---- */
  const addressFields = document.getElementById("addressFields");
  const pickupTimeWrap = document.getElementById("pickupTimeWrap");
  function renderMethod() {
    const shipping = selectedMethod() === "shipping";
    addressFields.classList.toggle("d-none", !shipping);
    pickupTimeWrap.classList.toggle("d-none", shipping);
    renderSummary();   // totals update instantly when the method changes
  }
  document.getElementById("fulfillPickup").addEventListener("change", renderMethod);
  document.getElementById("fulfillShipping").addEventListener("change", renderMethod);

  /* ---- field validation helpers ---- */
  function setValidity(input, ok) {
    input.classList.toggle("is-invalid", !ok);
    return ok;
  }

  /* An error clears as soon as the shopper edits that field again. */
  document.getElementById("checkoutForm").addEventListener("input", function (e) {
    if (e.target.classList) e.target.classList.remove("is-invalid");
  });
  document.getElementById("checkoutForm").addEventListener("change", function (e) {
    if (e.target.classList) e.target.classList.remove("is-invalid");
  });
  function validEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
  }
  function validCardNumber(v) {
    return /^\d{16}$/.test(v.replace(/[\s-]/g, ""));
  }
  function validExpiry(v) {
    const m = v.trim().match(/^(0[1-9]|1[0-2])\s*\/\s*(\d{2})$/);
    if (!m) return false;
    const month = Number(m[1]), year = 2000 + Number(m[2]);
    const now = new Date();
    // valid through the last day of the printed month
    return new Date(year, month, 0) >= new Date(now.getFullYear(), now.getMonth(), 1);
  }
  function validCvv(v) { return /^\d{3,4}$/.test(v.trim()); }
  function validZip(v) { return /^\d{5}$/.test(v.trim()); }

  /* ---- submit: validate everything, then "pay" ---- */
  document.getElementById("checkoutForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("fullName");
    const email = document.getElementById("email");
    const cardName = document.getElementById("cardName");
    const cardNumber = document.getElementById("cardNumber");
    const cardExpiry = document.getElementById("cardExpiry");
    const cardCvv = document.getElementById("cardCvv");

    let ok = true;
    ok = setValidity(name, name.value.trim().length >= 2) && ok;
    ok = setValidity(email, validEmail(email.value)) && ok;
    ok = setValidity(cardName, cardName.value.trim().length >= 2) && ok;
    ok = setValidity(cardNumber, validCardNumber(cardNumber.value)) && ok;
    ok = setValidity(cardExpiry, validExpiry(cardExpiry.value)) && ok;
    ok = setValidity(cardCvv, validCvv(cardCvv.value)) && ok;

    const method = selectedMethod();
    if (method === "pickup") {
      const time = document.getElementById("pickupTime");
      ok = setValidity(time, time.value !== "") && ok;
    } else {
      const street = document.getElementById("addrStreet");
      const city = document.getElementById("addrCity");
      const state = document.getElementById("addrState");
      const zip = document.getElementById("addrZip");
      ok = setValidity(street, street.value.trim().length >= 4) && ok;
      ok = setValidity(city, city.value.trim().length >= 2) && ok;
      ok = setValidity(state, /^[A-Za-z]{2}$/.test(state.value.trim())) && ok;
      ok = setValidity(zip, validZip(zip.value)) && ok;
    }

    if (!ok) {
      const firstError = document.querySelector(".is-invalid");
      if (firstError) firstError.focus();
      return;
    }

    /* Build the order (test mode — nothing is actually charged). */
    const subtotal = mmCartSubtotal(cart);
    const shipping = method === "shipping" ? SHIPPING_FLAT : 0;
    const order = {
      number: "MM-" + String(Math.floor(100000 + Math.random() * 900000)),
      placedAt: new Date().toISOString(),
      customer: { name: name.value.trim(), email: email.value.trim() },
      method: method,
      pickupTime: method === "pickup" ? document.getElementById("pickupTime").value : null,
      address: method === "shipping" ? {
        street: document.getElementById("addrStreet").value.trim(),
        city: document.getElementById("addrCity").value.trim(),
        state: document.getElementById("addrState").value.trim().toUpperCase(),
        zip: document.getElementById("addrZip").value.trim()
      } : null,
      items: cart.map(function (line) {
        return { label: lineLabel(line), qty: line.qty, each: mmLinePrice(line) };
      }),
      subtotal: subtotal,
      shipping: shipping,
      total: subtotal + shipping
    };

    mmSaveOrder(order);
    mmClearCart();
    window.location.href = "confirmation.html";
  });

  renderMethod();
  renderSummary();
})();
