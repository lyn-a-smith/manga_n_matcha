/* ============================================================
   Manga & Matcha — homepage extras (Sprint 1)
   The staff-pick bundle drops a book AND a drink into the
   cart, which is how a drink can ride along through checkout
   (US3 acceptance criteria scenario).
   ============================================================ */

(function () {
  const btn = document.getElementById("addPairBtn");
  if (!btn) return;

  btn.addEventListener("click", function () {
    const book = mmFindBook(MM_PAIRING.bookId);
    const drink = mmFindDrink(MM_PAIRING.drinkId);
    mmAddBook(MM_PAIRING.bookId, "paperback", 1);
    mmAddDrink(MM_PAIRING.drinkId, 1);
    mmToast("Added the pair: " + mmBookTitle(book) + " Vol. " + book.volume +
            " + " + drink.name + " 🍵");
  });
})();
