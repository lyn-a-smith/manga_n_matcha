/* ============================================================
   Manga & Matcha — confirmation page (Sprint 1, US3)
   Shows the order number + pickup time on screen and renders
   the simulated email receipt (test mode).
   ============================================================ */

(function () {
  const order = mmLoadOrder();
  const confirmEl = document.getElementById("confirmation");
  const noOrderEl = document.getElementById("noOrder");

  if (!order) {
    noOrderEl.classList.remove("d-none");
    return;
  }
  confirmEl.classList.remove("d-none");

  const firstName = order.customer.name.split(" ")[0];
  document.getElementById("confirmName").textContent = firstName;
  document.getElementById("orderNumber").textContent = order.number;

  const fulfillLine = document.getElementById("fulfillmentLine");
  if (order.method === "pickup") {
    fulfillLine.innerHTML = "🍵 Pick up <strong>today at " + order.pickupTime +
      "</strong> — 123 Sakura St., San Diego. Your drink will be made when you arrive.";
  } else {
    const a = order.address;
    fulfillLine.innerHTML = "📦 Shipping to " + a.street + ", " + a.city + ", " +
      a.state + " " + a.zip + " — arrives in 3–5 business days.";
  }

  /* ---- on-screen summary ---- */
  document.getElementById("confirmLines").innerHTML = order.items.map(function (item) {
    return (
      '<div class="d-flex justify-content-between mm-sumline">' +
        "<span>" + item.qty + " × " + item.label + "</span>" +
        "<span>" + mmMoney(item.each * item.qty) + "</span>" +
      "</div>"
    );
  }).join("");
  document.getElementById("confSubtotal").textContent = mmMoney(order.subtotal);
  document.getElementById("confShipping").textContent = order.shipping === 0 ? "FREE" : mmMoney(order.shipping);
  document.getElementById("confTotal").textContent = mmMoney(order.total);

  /* ---- simulated email receipt ---- */
  document.getElementById("emailTo").textContent = order.customer.email;
  document.getElementById("emailSubjectNo").textContent = order.number;
  document.getElementById("emailName").textContent = firstName;
  document.getElementById("emailBodyLine").textContent =
    order.method === "pickup"
      ? "Your order " + order.number + " is confirmed and will be ready for free in-store pickup today at " + order.pickupTime + "."
      : "Your order " + order.number + " is confirmed and is on its way to " + order.address.city + ", " + order.address.state + ".";
  document.getElementById("emailItems").innerHTML = order.items.map(function (item) {
    return item.qty + " × " + item.label + " — " + mmMoney(item.each * item.qty);
  }).join("<br>");
  document.getElementById("emailTotal").textContent = mmMoney(order.total);
})();
