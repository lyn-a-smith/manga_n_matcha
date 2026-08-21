/* ============================================================
   Manga & Matcha — catalog seed data (Sprint 1, US1/US2)
   In a later sprint this would come from a backend API.
   Each book has per-format price + stock so the details page
   can switch prices and compute the pickup badge (US2).
   ============================================================ */

const MM_CATALOG = [
  /* ---- Moonlit Blade (Action) ---- */
  {
    id: "moonlit-blade-1", series: "Moonlit Blade", volume: 1,
    author: "Rin Takahashi", genre: "Action", language: "English",
    cover: "c1", isNew: false,
    formats: {
      paperback: { price: 10.99, stock: 7 },
      hardcover: { price: 17.99, stock: 3 }
    },
    description: "A disgraced swordswoman takes night work as a bodyguard in Edo, where every client hides a secret and every alley hides a blade."
  },
  {
    id: "moonlit-blade-2", series: "Moonlit Blade", volume: 2,
    author: "Rin Takahashi", genre: "Action", language: "English",
    cover: "c1", isNew: false,
    formats: {
      paperback: { price: 11.99, stock: 5 },
      hardcover: { price: 18.99, stock: 0 }
    },
    description: "The Moonlit Blade is stolen, and Sana must cross three provinces in five nights to reclaim it before the new moon."
  },
  {
    id: "moonlit-blade-3", series: "Moonlit Blade", volume: 3,
    author: "Rin Takahashi", genre: "Action", language: "English",
    cover: "c1", isNew: true,
    formats: {
      paperback: { price: 12.99, stock: 12 },
      hardcover: { price: 19.99, stock: 4 }
    },
    description: "Sana finally faces the master who trained her — and the truth about the night she was exiled. The volume everyone has been waiting for."
  },
  {
    id: "moonlit-blade-jp-1", series: "Moonlit Blade", volume: 1,
    title: "月光の刃", author: "Rin Takahashi", genre: "Action", language: "Japanese",
    cover: "c1", isNew: false,
    formats: {
      paperback: { price: 9.99, stock: 4 },
      hardcover: null
    },
    description: "Original Japanese edition (月光の刃 第1巻). Right-to-left reading, publisher dust jacket included."
  },
  {
    id: "moonlit-blade-jp-2", series: "Moonlit Blade", volume: 2,
    title: "月光の刃", author: "Rin Takahashi", genre: "Action", language: "Japanese",
    cover: "c1", isNew: false,
    formats: {
      paperback: { price: 9.99, stock: 2 },
      hardcover: null
    },
    description: "Original Japanese edition (月光の刃 第2巻). Right-to-left reading, publisher dust jacket included."
  },

  /* ---- Sakura Post Office (Slice of life) ---- */
  {
    id: "sakura-post-office-1", series: "Sakura Post Office", volume: 1,
    author: "Emi Watanabe", genre: "Slice of life", language: "English",
    cover: "c2", isNew: false,
    formats: {
      paperback: { price: 10.99, stock: 9 },
      hardcover: { price: 16.99, stock: 5 }
    },
    description: "A tiny post office under a cherry tree delivers letters that arrive exactly when the reader needs them — not always when they were sent."
  },
  {
    id: "sakura-post-office-2", series: "Sakura Post Office", volume: 2,
    author: "Emi Watanabe", genre: "Slice of life", language: "English",
    cover: "c2", isNew: true,
    formats: {
      paperback: { price: 11.99, stock: 8 },
      hardcover: { price: 17.99, stock: 2 }
    },
    description: "Postmaster Hana takes on an apprentice who can't read handwriting — and a letter forty years late finally finds its address."
  },
  {
    id: "sakura-post-office-jp-1", series: "Sakura Post Office", volume: 1,
    title: "さくら郵便局", author: "Emi Watanabe", genre: "Slice of life", language: "Japanese",
    cover: "c2", isNew: false,
    formats: {
      paperback: { price: 9.99, stock: 6 },
      hardcover: null
    },
    description: "Original Japanese edition (さくら郵便局 第1巻). Right-to-left reading with furigana."
  },

  /* ---- Tea Spirits (Fantasy) ---- */
  {
    id: "tea-spirits-1", series: "Tea Spirits", volume: 1,
    author: "Haruko Sato", genre: "Fantasy", language: "English",
    cover: "c3", isNew: true,
    formats: {
      paperback: { price: 12.99, stock: 10 },
      hardcover: { price: 18.99, stock: 6 }
    },
    description: "Every teahouse has a resident spirit. Mio can see them all — and hers keeps re-steeping the same pot until she fixes her life. A gentle ghost story that tastes better cold."
  },
  {
    id: "tea-spirits-jp-1", series: "Tea Spirits", volume: 1,
    title: "茶の精霊", author: "Haruko Sato", genre: "Fantasy", language: "Japanese",
    cover: "c3", isNew: false,
    formats: {
      paperback: { price: 9.99, stock: 3 },
      hardcover: null
    },
    description: "Original Japanese edition (茶の精霊 第1巻). Includes the bonus chapter not printed in the English release."
  },

  /* ---- Storm & Ink (Action) ---- */
  {
    id: "storm-and-ink-4", series: "Storm & Ink", volume: 4,
    author: "Kenji Mori", genre: "Action", language: "English",
    cover: "c4", isNew: false,
    formats: {
      paperback: { price: 13.49, stock: 4 },
      hardcover: { price: 20.99, stock: 2 }
    },
    description: "Calligrapher-turned-stormcaller Jiro paints seals faster than the typhoon can break them — until the ink runs out mid-siege."
  },
  {
    id: "storm-and-ink-5", series: "Storm & Ink", volume: 5,
    author: "Kenji Mori", genre: "Action", language: "English",
    cover: "c4", isNew: true,
    formats: {
      paperback: { price: 13.99, stock: 6 },
      hardcover: { price: 21.99, stock: 0 }
    },
    description: "The Ink Guild's final secret is out: the storms were never natural. Jiro must unwrite the very first seal."
  },

  /* ---- Neon Ronin (Sci-fi) ---- */
  {
    id: "neon-ronin-6", series: "Neon Ronin", volume: 6,
    author: "Aki Yamada", genre: "Sci-fi", language: "English",
    cover: "c5", isNew: false,
    formats: {
      paperback: { price: 12.49, stock: 5 },
      hardcover: { price: 19.49, stock: 3 }
    },
    description: "A masterless android samurai walks the neon districts of New Kyoto, taking jobs no human blade would touch."
  },
  {
    id: "neon-ronin-7", series: "Neon Ronin", volume: 7,
    author: "Aki Yamada", genre: "Sci-fi", language: "English",
    cover: "c5", isNew: true,
    formats: {
      paperback: { price: 12.99, stock: 1 },
      hardcover: { price: 19.99, stock: 5 }
    },
    description: "Kuro finds his original owner's memory chip — and with it, the order he was built to refuse. The series' turning point."
  },

  /* ---- The Library Cat (Slice of life) ---- */
  {
    id: "library-cat-3", series: "The Library Cat", volume: 3,
    author: "Yuki Tanaka", genre: "Slice of life", language: "English",
    cover: "c6", isNew: false,
    formats: {
      paperback: { price: 11.49, stock: 7 },
      hardcover: null
    },
    description: "Mr. Tortoiseshell adopts the night shift, guiding insomniac readers to exactly the wrong book — which turns out to be the right one."
  },
  {
    id: "library-cat-4", series: "The Library Cat", volume: 4,
    author: "Yuki Tanaka", genre: "Slice of life", language: "English",
    cover: "c6", isNew: true,
    formats: {
      paperback: { price: 11.99, stock: 8 },
      hardcover: null
    },
    description: "A rival bookstore opens across the street — staffed by a very organized dog. The fluffiest turf war in manga."
  }
];

/* Café items that can ride along in the cart (via the homepage
   staff-pick bundle). The full café menu is a future sprint (PBI-07). */
const MM_DRINKS = [
  {
    id: "iced-yuzu-matcha", type: "drink", name: "Iced Yuzu Matcha",
    price: 4.00,
    description: "Ceremonial matcha shaken with yuzu syrup over ice."
  }
];

/* The homepage staff-pick pairing (book + drink for $16.99). */
const MM_PAIRING = { bookId: "tea-spirits-1", drinkId: "iced-yuzu-matcha" };

/* Filter options shown on the catalog page (US1). */
const MM_GENRES = ["Action", "Fantasy", "Sci-fi", "Slice of life"];
const MM_LANGUAGES = ["English", "Japanese"];

/* ---- small helpers shared by pages ---- */
function mmFindBook(id) {
  return MM_CATALOG.find(function (b) { return b.id === id; }) || null;
}
function mmFindDrink(id) {
  return MM_DRINKS.find(function (d) { return d.id === id; }) || null;
}
/* Display title: JP editions carry their own `title`, EN editions use the series name. */
function mmBookTitle(book) {
  return book.title || book.series;
}
