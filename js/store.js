/* ============================================================
   Manga & Matcha — cart store (Sprint 1, US3)
   The cart lives in localStorage so it survives page loads.
   Line items look like:
     { kind:"book",  id, format:"paperback"|"hardcover", qty }
     { kind:"drink", id, qty }
   ============================================================ */

const MM_CART_KEY = "mm_cart_v1";
const MM_ORDER_KEY = "mm_last_order_v1";
const MM_QTY_MAX = 10; // validation: keep quantities sane

/* ---- storage (wrapped so a blocked localStorage never crashes the page) ---- */
function mmLoadCart() {
  try {
    const raw = localStorage.getItem(MM_CART_KEY);
    const cart = raw ? JSON.parse(raw) : [];
    return Array.isArray(cart) ? cart : [];
  } catch (e) { return []; }
}
function mmSaveCart(cart) {
  try { localStorage.setItem(MM_CART_KEY, JSON.stringify(cart)); } catch (e) { /* demo mode */ }
  mmRenderCartBadge();
}

/* ---- mutations ---- */
function mmAddBook(bookId, format, qty) {
  const cart = mmLoadCart();
  const line = cart.find(function (l) { return l.kind === "book" && l.id === bookId && l.format === format; });
  if (line) {
    line.qty = Math.min(MM_QTY_MAX, line.qty + qty);
  } else {
    cart.push({ kind: "book", id: bookId, format: format, qty: Math.min(MM_QTY_MAX, qty) });
  }
  mmSaveCart(cart);
}
function mmAddDrink(drinkId, qty) {
  const cart = mmLoadCart();
  const line = cart.find(function (l) { return l.kind === "drink" && l.id === drinkId; });
  if (line) {
    line.qty = Math.min(MM_QTY_MAX, line.qty + qty);
  } else {
    cart.push({ kind: "drink", id: drinkId, qty: Math.min(MM_QTY_MAX, qty) });
  }
  mmSaveCart(cart);
}
function mmSetQty(index, qty) {
  const cart = mmLoadCart();
  if (!cart[index]) return;
  qty = Math.round(Number(qty));
  if (isNaN(qty) || qty < 1) qty = 1;          // never below 1 — use Remove instead
  if (qty > MM_QTY_MAX) qty = MM_QTY_MAX;      // cap at 10 per line
  cart[index].qty = qty;
  mmSaveCart(cart);
}
function mmRemoveLine(index) {
  const cart = mmLoadCart();
  cart.splice(index, 1);
  mmSaveCart(cart);
}
function mmClearCart() { mmSaveCart([]); }

/* ---- derived values ---- */
function mmLinePrice(line) {
  if (line.kind === "drink") {
    const d = mmFindDrink(line.id);
    return d ? d.price : 0;
  }
  const b = mmFindBook(line.id);
  if (!b || !b.formats[line.format]) return 0;
  return b.formats[line.format].price;
}
function mmCartSubtotal(cart) {
  return cart.reduce(function (sum, line) { return sum + mmLinePrice(line) * line.qty; }, 0);
}
function mmCartCount(cart) {
  return cart.reduce(function (sum, line) { return sum + line.qty; }, 0);
}
function mmMoney(n) {
  return "$" + n.toFixed(2);
}

/* ---- shared UI: cart badge in the navbar + "added" toast ---- */
function mmRenderCartBadge() {
  const badge = document.querySelector("[data-cart-badge]");
  if (!badge) return;
  const count = mmCartCount(mmLoadCart());
  badge.textContent = count;
  badge.classList.toggle("d-none", count === 0);
  const cartLink = document.querySelector("[data-cart-link]");
  if (cartLink) {
    cartLink.setAttribute("aria-label", "Cart, " + count + (count === 1 ? " item" : " items"));
  }
}
function mmToast(message) {
  let toast = document.querySelector(".mm-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "mm-toast";
    toast.setAttribute("role", "status");   // announced politely by screen readers
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(function () { toast.classList.remove("show"); }, 2200);
}

/* ---- last order (written by checkout, read by confirmation) ---- */
function mmSaveOrder(order) {
  try { localStorage.setItem(MM_ORDER_KEY, JSON.stringify(order)); } catch (e) { /* demo mode */ }
}
function mmLoadOrder() {
  try {
    const raw = localStorage.getItem(MM_ORDER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}

/* Every page shows the badge on load. */
document.addEventListener("DOMContentLoaded", mmRenderCartBadge);
