/* ============================================================
   Manga & Matcha — cart page (Sprint 1, US3)
   Change quantities, remove lines, and watch the totals
   update instantly (US3 acceptance criteria).
   ============================================================ */

(function () {
  const linesEl = document.getElementById("cartLines");
  const layoutEl = document.getElementById("cartLayout");
  const emptyEl = document.getElementById("cartEmpty");

  function lineTitle(line) {
    if (line.kind === "drink") {
      const d = mmFindDrink(line.id);
      return d ? d.name : "Drink";
    }
    const b = mmFindBook(line.id);
    return b ? mmBookTitle(b) + " — Vol. " + b.volume : "Book";
  }

  function lineMeta(line) {
    if (line.kind === "drink") return "Café drink · made at pickup";
    return line.format === "hardcover" ? "Hardcover" : "Paperback";
  }

  function lineCover(line) {
    if (line.kind === "drink") {
      return '<div class="mm-line-cover mm-line-drink" aria-hidden="true">🍵</div>';
    }
    const b = mmFindBook(line.id);
    return '<div class="mm-line-cover mm-cov ' + (b ? b.cover : "c1") + '" aria-hidden="true">' +
             '<span class="mm-cov-title">' + (b ? mmBookTitle(b) : "") + "</span>" +
           "</div>";
  }

  function render() {
    const cart = mmLoadCart();

    if (cart.length === 0) {
      layoutEl.classList.add("d-none");
      emptyEl.classList.remove("d-none");
      return;
    }
    layoutEl.classList.remove("d-none");
    emptyEl.classList.add("d-none");

    linesEl.innerHTML = cart.map(function (line, i) {
      const each = mmLinePrice(line);
      return (
        '<div class="mm-cart-line" data-index="' + i + '">' +
          lineCover(line) +
          '<div class="mm-line-info">' +
            '<div class="mm-line-title">' + lineTitle(line) + "</div>" +
            '<div class="mm-line-meta">' + lineMeta(line) + " · " + mmMoney(each) + " each</div>" +
            '<button type="button" class="mm-line-remove" data-remove="' + i + '">Remove</button>' +
          "</div>" +
          '<div class="mm-line-qty" aria-label="Quantity for ' + lineTitle(line) + '">' +
            '<button type="button" class="mm-qty-btn" data-dec="' + i + '" aria-label="Decrease quantity">−</button>' +
            '<input type="number" class="form-control mm-qty-input" data-qty="' + i + '" value="' + line.qty + '" min="1" max="10" inputmode="numeric" aria-label="Quantity">' +
            '<button type="button" class="mm-qty-btn" data-inc="' + i + '" aria-label="Increase quantity">+</button>' +
          "</div>" +
          '<div class="mm-line-total">' + mmMoney(each * line.qty) + "</div>" +
        "</div>"
      );
    }).join("");

    document.getElementById("summaryCount").textContent = mmCartCount(cart);
    document.getElementById("summarySubtotal").textContent = mmMoney(mmCartSubtotal(cart));
    document.getElementById("summaryTotal").textContent = mmMoney(mmCartSubtotal(cart));

    /* wire the controls */
    linesEl.querySelectorAll("[data-dec]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const i = Number(btn.dataset.dec);
        const cart = mmLoadCart();
        if (cart[i].qty <= 1) return;          // stop at 1; Remove deletes the line
        mmSetQty(i, cart[i].qty - 1);
        render();
      });
    });
    linesEl.querySelectorAll("[data-inc]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const i = Number(btn.dataset.inc);
        const cart = mmLoadCart();
        mmSetQty(i, cart[i].qty + 1);
        render();
      });
    });
    linesEl.querySelectorAll("[data-qty]").forEach(function (input) {
      input.addEventListener("change", function () {
        mmSetQty(Number(input.dataset.qty), input.value);
        render();
      });
    });
    linesEl.querySelectorAll("[data-remove]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        mmRemoveLine(Number(btn.dataset.remove));
        render();
      });
    });
  }

  render();
})();
