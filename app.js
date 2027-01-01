(() => {
  const books = {
    winter: { title: "The Winter Garden", author: "Clara Thorne", price: 16.99 },
    woods: { title: "Lost in the Woods", author: "David Sterling", price: 18.50 },
    light: { title: "A Life of Light", author: "Maya Lin", price: 22.00 },
    quiet: { title: "The Quiet Room", author: "Elena Rostova", price: 14.95 }
  };
  const cart = new Map();
  const wishlist = new Set();
  const cards = [...document.querySelectorAll(".book-card")];
  const grid = document.querySelector("#book-grid");
  const search = document.querySelector("#book-search");
  const toast = document.querySelector("#toast");
  let activeGenre = "All";
  let toastTimer;

  function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }
  function updateCounts() {
    document.querySelector("#cart-count").textContent = [...cart.values()].reduce((a, b) => a + b, 0);
    document.querySelector("#wish-count").textContent = wishlist.size;
  }
  function filterBooks() {
    const query = search.value.trim().toLowerCase();
    let shown = 0;
    cards.forEach(card => {
      const book = books[card.querySelector("[data-add]").dataset.add];
      const matchesGenre = activeGenre === "All" || card.dataset.genre === activeGenre;
      const matchesQuery = !query || (book.title + " " + book.author + " " + card.dataset.genre).toLowerCase().includes(query);
      card.hidden = !(matchesGenre && matchesQuery);
      if (!card.hidden) shown++;
    });
    document.querySelector("#empty-state").hidden = shown !== 0;
    document.querySelector("#result-count").textContent = query || activeGenre !== "All" ? shown + (shown === 1 ? " lovely read" : " lovely reads") : "A little something for everyone";
  }

  document.querySelector("#search-form").addEventListener("submit", event => {
    event.preventDefault();
    activeGenre = "All";
    filterBooks();
    document.querySelector("#featured").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  search.addEventListener("input", filterBooks);
  document.querySelector("#clear-filter").addEventListener("click", event => {
    event.preventDefault();
    search.value = "";
    activeGenre = "All";
    filterBooks();
  });
  document.querySelectorAll("[data-add]").forEach(button => {
    button.addEventListener("click", () => {
      const id = button.dataset.add;
      cart.set(id, (cart.get(id) || 0) + 1);
      updateCounts();
      notify(books[id].title + " added to your bag.");
      button.innerHTML = "Added ✓";
      setTimeout(() => button.innerHTML = 'Add to bag <span>↗</span>', 1300);
    });
  });
  document.querySelectorAll("[data-wish]").forEach(button => {
    button.addEventListener("click", () => {
      const id = button.dataset.wish;
      if (wishlist.has(id)) {
        wishlist.delete(id);
        button.classList.remove("is-wished");
        button.textContent = "♡";
        notify(books[id].title + " removed from your wishlist.");
      } else {
        wishlist.add(id);
        button.classList.add("is-wished");
        button.textContent = "♥";
        notify(books[id].title + " saved to your wishlist.");
      }
      updateCounts();
    });
  });
  document.querySelector("#wishlist-toggle").addEventListener("click", () => {
    const names = [...wishlist].map(id => books[id].title);
    notify(names.length ? "Your wishlist: " + names.join(", ") : "Your wishlist is waiting for its first story.");
  });
  document.querySelector(".cart-toggle").addEventListener("click", () => {
    const items = [...cart].map(([id, qty]) => books[id].title + " × " + qty);
    notify(items.length ? "Your bag: " + items.join(", ") : "Your bag is empty. Find a story you love.");
  });
  document.querySelector(".search-toggle").addEventListener("click", () => {
    search.focus();
    search.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  document.querySelector("#newsletter-form").addEventListener("submit", event => {
    event.preventDefault();
    const email = document.querySelector("#email").value.trim();
    document.querySelector("#form-message").textContent = "Thanks for joining our nook, " + email + "!";
    event.currentTarget.reset();
  });
  const themeButton = document.querySelector("#theme-toggle");
  const savedTheme = localStorage.getItem("nook-theme");
  if (savedTheme === "dark") document.documentElement.dataset.theme = "dark";
  function syncThemeButton() {
    const dark = document.documentElement.dataset.theme === "dark";
    themeButton.textContent = dark ? "☀" : "☾";
    themeButton.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    themeButton.title = dark ? "Switch to light mode" : "Switch to dark mode";
  }
  themeButton.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    if (next === "dark") document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    localStorage.setItem("nook-theme", next);
    syncThemeButton();
  });
  syncThemeButton();
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".desktop-nav");
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "✕" : "☰";
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  }));
  updateCounts();
})();