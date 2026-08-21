/* ============================================================
   Manga & Matcha — book details page (Sprint 1, US2)
   Shows cover, author, description; switching between
   paperback and hardcover updates the price AND the stock
   badge that says whether free in-store pickup is available
   today (US2 acceptance criteria).
   ============================================================ */

(function () {
  const params = new URLSearchParams(window.location.search);
  const book = mmFindBook(params.get("id"));

  const detailsEl = document.getElementById("bookDetails");
  const notFoundEl = document.getElementById("notFound");

  if (!book) {
    notFoundEl.classList.remove("d-none");
    return;
  }
  detailsEl.classList.remove("d-none");

  /* ---- static fields ---- */
  document.title = mmBookTitle(book) + " Vol. " + book.volume + " — Manga & Matcha";
  document.getElementById("bookTitle").textContent = mmBookTitle(book) + " — Vol. " + book.volume;
  document.getElementById("bookAuthor").textContent = book.author;
  document.getElementById("bookGenre").textContent = book.genre;
  document.getElementById("bookLanguage").textContent = book.language;
  document.getElementById("bookVolume").textContent = "Volume " + book.volume;
  document.getElementById("bookDescription").textContent = book.description;

  const cover = document.getElementById("bookCover");
  cover.classList.add(book.cover);
  document.getElementById("coverVol").textContent = "Vol. " + book.volume;
  document.getElementById("coverTitle").textContent = mmBookTitle(book);

  /* ---- format selector ---- */
  const formatGroup = document.getElementById("formatGroup");
  const available = ["paperback", "hardcover"].filter(function (f) { return book.formats[f]; });
  let selectedFormat = available[0];

  function formatLabel(f) { return f === "paperback" ? "Paperback" : "Hardcover"; }

  function renderFormats() {
    formatGroup.innerHTML = available.map(function (f) {
      const info = book.formats[f];
      const checked = f === selectedFormat;
      return (
        '<label class="mm-format-pill' + (checked ? " selected" : "") + '">' +
          '<input type="radio" name="format" value="' + f + '"' + (checked ? " checked" : "") + ">" +
          '<span class="mm-format-name">' + formatLabel(f) + "</span>" +
          '<span class="mm-format-price">' + mmMoney(info.price) + "</span>" +
        "</label>"
      );
    }).join("");
    if (available.length === 1) {
      formatGroup.insertAdjacentHTML("beforeend",
        '<span class="mm-format-only">' + formatLabel(available[0]) + " only</span>");
    }
    formatGroup.querySelectorAll('input[name="format"]').forEach(function (input) {
      input.addEventListener("change", function () {
        selectedFormat = input.value;
        renderFormats();      // re-render so the selected pill highlights
        renderPriceAndStock();
      });
    });
  }

  /* ---- price + stock badge (the heart of US2) ---- */
  function renderPriceAndStock() {
    const info = book.formats[selectedFormat];
    document.getElementById("bookPrice").textContent = mmMoney(info.price);

    const badge = document.getElementById("stockBadge");
    const note = document.getElementById("pickupNote");
    badge.classList.remove("mm-stock-in", "mm-stock-low", "mm-stock-out");

    if (info.stock >= 5) {
      badge.classList.add("mm-stock-in");
      badge.textContent = "✓ In stock — free in-store pickup today";
      note.textContent = "Pick it up at the counter with your drink — no shipping fee.";
    } else if (info.stock >= 1) {
      badge.classList.add("mm-stock-low");
      badge.textContent = "⚠ Only " + info.stock + " left — free in-store pickup today";
      note.textContent = "Low stock at the counter — grab it before it's gone.";
    } else {
      badge.classList.add("mm-stock-out");
      badge.textContent = "✕ Out of stock — ships in 2–3 weeks";
      note.textContent = "In-store pickup is not available today for this format. You can still order it shipped.";
    }
  }

  renderFormats();
  renderPriceAndStock();

  /* ---- add to cart (feeds US3) ---- */
  const qtyInput = document.getElementById("qtyInput");
  const qtyError = document.getElementById("qtyError");
  document.getElementById("addToCart").addEventListener("click", function () {
    const qty = Math.round(Number(qtyInput.value));
    if (isNaN(qty) || qty < 1 || qty > 10) {
      qtyError.classList.remove("d-none");
      qtyInput.classList.add("is-invalid");
      return;
    }
    qtyError.classList.add("d-none");
    qtyInput.classList.remove("is-invalid");
    mmAddBook(book.id, selectedFormat, qty);
    mmToast("Added to cart: " + mmBookTitle(book) + " Vol. " + book.volume +
            " (" + formatLabel(selectedFormat) + ") × " + qty);
  });

  /* ---- more from this series ---- */
  const siblings = MM_CATALOG.filter(function (b) {
    return b.series === book.series && b.id !== book.id;
  });
  const moreWrap = document.getElementById("moreWrap");
  if (siblings.length === 0) {
    moreWrap.classList.add("d-none");
  } else {
    document.getElementById("moreFromSeries").innerHTML = siblings.map(function (b) {
      const price = b.formats.paperback ? b.formats.paperback.price : b.formats.hardcover.price;
      return (
        '<div class="col">' +
          '<a href="book.html?id=' + b.id + '" class="mm-book">' +
            '<div class="mm-cov ' + b.cover + '">' +
              '<span class="mm-vol">Vol. ' + b.volume + "</span>" +
              '<span class="mm-cov-title">' + mmBookTitle(b) + "</span>" +
            "</div>" +
            '<div class="mm-book-name">' + mmBookTitle(b) + "</div>" +
            '<div class="mm-book-meta">Vol. ' + b.volume + " · " + b.language +
              ' · <span class="mm-price">' + mmMoney(price) + "</span></div>" +
          "</a>" +
        "</div>"
      );
    }).join("");
  }
})();
