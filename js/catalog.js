/* ============================================================
   Manga & Matcha — catalog page logic (Sprint 1, US1)
   Browse the catalog grouped by series, filtered by genre
   and language. Acceptance criteria covered:
   - selected filters show only matching titles
     (cover, title, volume, price)
   - zero matches shows a friendly message with a
     "clear filters" action
   ============================================================ */

(function () {
  const genreSelect = document.getElementById("genreFilter");
  const languageSelect = document.getElementById("languageFilter");
  const resultsEl = document.getElementById("catalogResults");
  const emptyEl = document.getElementById("emptyState");
  const countEl = document.getElementById("resultCount");

  /* ---- build the filter dropdowns from the data ---- */
  MM_GENRES.forEach(function (g) {
    genreSelect.insertAdjacentHTML("beforeend", '<option value="' + g + '">' + g + "</option>");
  });
  MM_LANGUAGES.forEach(function (l) {
    languageSelect.insertAdjacentHTML("beforeend", '<option value="' + l + '">' + l + "</option>");
  });

  /* Filters can arrive in the URL (e.g. catalog.html?genre=Fantasy)
     so filtered views can be linked and the back button works. */
  const params = new URLSearchParams(window.location.search);
  if (params.get("genre")) genreSelect.value = params.get("genre");
  if (params.get("language")) languageSelect.value = params.get("language");

  function currentFilters() {
    return { genre: genreSelect.value, language: languageSelect.value };
  }

  function applyFilters(books, f) {
    return books.filter(function (b) {
      const genreOk = !f.genre || b.genre === f.genre;
      const langOk = !f.language || b.language === f.language;
      return genreOk && langOk;
    });
  }

  /* Group a flat list of volumes into [{series, author, genre, books:[…]}] */
  function groupBySeries(books) {
    const groups = [];
    books.forEach(function (b) {
      let g = groups.find(function (x) { return x.series === b.series; });
      if (!g) {
        g = { series: b.series, author: b.author, genre: b.genre, books: [] };
        groups.push(g);
      }
      g.books.push(b);
    });
    return groups;
  }

  function bookCard(b) {
    const price = b.formats.paperback ? b.formats.paperback.price : b.formats.hardcover.price;
    const jpTag = b.language === "Japanese" ? '<span class="mm-lang-tag">JP</span>' : "";
    const newTag = b.isNew ? '<span class="mm-new-tag">New</span>' : "";
    return (
      '<div class="col">' +
        '<a href="book.html?id=' + b.id + '" class="mm-book">' +
          '<div class="mm-cov ' + b.cover + '">' + newTag + jpTag +
            '<span class="mm-vol">Vol. ' + b.volume + "</span>" +
            '<span class="mm-cov-title">' + mmBookTitle(b) + "</span>" +
          "</div>" +
          '<div class="mm-book-name">' + mmBookTitle(b) + "</div>" +
          '<div class="mm-book-meta">Vol. ' + b.volume + " · " + b.language +
            ' · <span class="mm-price">' + mmMoney(price) + "</span></div>" +
        "</a>" +
      "</div>"
    );
  }

  function render() {
    const f = currentFilters();
    const matches = applyFilters(MM_CATALOG, f);
    const groups = groupBySeries(matches);

    /* keep the URL in sync (nice for sharing / back button) */
    const qs = new URLSearchParams();
    if (f.genre) qs.set("genre", f.genre);
    if (f.language) qs.set("language", f.language);
    const newUrl = window.location.pathname + (qs.toString() ? "?" + qs.toString() : "");
    window.history.replaceState(null, "", newUrl);

    countEl.textContent = "Showing " + matches.length + " of " + MM_CATALOG.length + " volumes";

    if (matches.length === 0) {
      resultsEl.innerHTML = "";
      emptyEl.classList.remove("d-none");
      return;
    }
    emptyEl.classList.add("d-none");

    resultsEl.innerHTML = groups.map(function (g) {
      return (
        '<section class="mm-series-group mb-4" aria-label="' + g.series + '">' +
          '<div class="d-flex flex-wrap align-items-baseline gap-2 mb-2">' +
            '<h2 class="mm-series-title mb-0">' + g.series + "</h2>" +
            '<span class="mm-series-meta">by ' + g.author + "</span>" +
            '<span class="mm-genre-chip">' + g.genre + "</span>" +
          "</div>" +
          '<div class="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-6 g-3">' +
            g.books.map(bookCard).join("") +
          "</div>" +
        "</section>"
      );
    }).join("");
  }

  function clearFilters() {
    genreSelect.value = "";
    languageSelect.value = "";
    render();
  }

  genreSelect.addEventListener("change", render);
  languageSelect.addEventListener("change", render);
  document.getElementById("clearFilters").addEventListener("click", clearFilters);
  document.getElementById("emptyClear").addEventListener("click", clearFilters);

  render();
})();
