/*
=========================================
МЕДВЕДЪ — MAIN JS
=========================================
*/

const products = [
  {
    id: 1,
    name: "Спиннинг Bear River Pro",
    category: "fishing",
    brand: "Shimano",
    price: 12990,
    oldPrice: 14990,
    rating: 5,
    image: "https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Катушка Predator X",
    category: "fishing",
    brand: "Daiwa",
    price: 9990,
    oldPrice: 11990,
    rating: 4,
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Охотничий нож Медведь",
    category: "hunting",
    brand: "Cold Steel",
    price: 7490,
    oldPrice: 8990,
    rating: 5,
    image: "https://images.unsplash.com/photo-1523395555535-a4396e7d87f5?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Тактический рюкзак Forest",
    category: "hunting",
    brand: "5.11",
    price: 11990,
    oldPrice: 13990,
    rating: 5,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 5,
    name: "Эхолот SmartFish X7",
    category: "fishing",
    brand: "Garmin",
    price: 23990,
    oldPrice: 26990,
    rating: 5,
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 6,
    name: "Охотничий костюм Тайга",
    category: "hunting",
    brand: "Huntsman",
    price: 18990,
    oldPrice: 21990,
    rating: 4,
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop"
  }
];

/*
=========================================
LOCAL STORAGE
=========================================
*/
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function getFavorites() {
  return JSON.parse(localStorage.getItem("favorites")) || [];
}

function saveFavorites(items) {
  localStorage.setItem("favorites", JSON.stringify(items));
  updateFavoriteCount();
}

/*
=========================================
COUNTERS
=========================================
*/
function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.qty, 0);
  const el = document.getElementById("cartCount");
  if (el) el.textContent = count;
}

function updateFavoriteCount() {
  const count = getFavorites().length;
  const el = document.getElementById("favoriteCount");
  if (el) el.textContent = count;
}

/*
=========================================
UTILS
=========================================
*/
function money(value) {
  return new Intl.NumberFormat("ru-RU").format(value) + " ₽";
}

function ratingStars(rating) {
  let stars = "";
  for (let i = 0; i < 5; i++) {
    stars += i < rating
      ? '<i class="fa-solid fa-star"></i>'
      : '<i class="fa-regular fa-star"></i>';
  }
  return stars;
}

function toast(message) {
  const old = document.querySelector(".toast-msg");
  if (old) old.remove();

  const div = document.createElement("div");
  div.className = "toast-msg";
  div.textContent = message;

  document.body.appendChild(div);

  setTimeout(() => {
    div.remove();
  }, 2500);
}

/*
=========================================
CART
=========================================
*/
function addToCart(id) {
  const cart = getCart();
  const existing = cart.find(i => i.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({
      id,
      qty: 1
    });
  }

  saveCart(cart);
  toast("Товар добавлен в корзину");
}

function removeFromCart(id) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== id);
  saveCart(cart);
  renderCart();
}

function changeQty(id, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);

  if (!item) return;

  item.qty += delta;

  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }

  saveCart(cart);
  renderCart();
}

/*
=========================================
FAVORITES
=========================================
*/
function toggleFavorite(id) {
  let fav = getFavorites();

  if (fav.includes(id)) {
    fav = fav.filter(x => x !== id);
    toast("Удалено из избранного");
  } else {
    fav.push(id);
    toast("Добавлено в избранное");
  }

  saveFavorites(fav);
}

/*
=========================================
PRODUCT CARD
=========================================
*/
function productCard(product) {
  return `
    <div class="col-lg-4 col-md-6">
      <div class="product-card">

        <div class="product-image">
          <img src="${product.image}" alt="${product.name}">
        </div>

        <div class="product-body">

          <div class="d-flex justify-content-between align-items-start mb-2">
            <div class="product-title">${product.name}</div>

            <button
              onclick="toggleFavorite(${product.id})"
              class="btn btn-sm"
            >
              <i class="fa-regular fa-heart"></i>
            </button>
          </div>

          <div class="product-rating">
            ${ratingStars(product.rating)}
          </div>

          <div class="price-row">
            <div class="price">${money(product.price)}</div>
            <div class="old-price">${money(product.oldPrice)}</div>
          </div>

          <div class="card-actions">
            <button
              class="btn-cart"
              onclick="addToCart(${product.id})"
            >
              В корзину
            </button>

            <a
              href="product.html?id=${product.id}"
              class="btn-more"
            >
              Подробнее
            </a>
          </div>

        </div>
      </div>
    </div>
  `;
}

/*
=========================================
RENDER HOME
=========================================
*/
function renderHomeProducts() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  grid.innerHTML = products
    .slice(0, 6)
    .map(productCard)
    .join("");
}

/*
=========================================
CATALOG
=========================================
*/
let filteredProducts = [...products];
let currentPage = 1;
const perPage = 6;

function renderCatalog() {
  const grid = document.getElementById("catalogGrid");
  if (!grid) return;

  const start = (currentPage - 1) * perPage;
  const end = start + perPage;

  const pageItems = filteredProducts.slice(start, end);

  grid.innerHTML = pageItems.map(productCard).join("");

  renderPagination();
}

function renderPagination() {
  const box = document.getElementById("pagination");
  if (!box) return;

  const pages = Math.ceil(filteredProducts.length / perPage);

  let html = "";

  for (let i = 1; i <= pages; i++) {
    html += `
      <li class="page-item ${i === currentPage ? "active" : ""}">
        <button class="page-link" onclick="goPage(${i})">
          ${i}
        </button>
      </li>
    `;
  }

  box.innerHTML = html;
}

function goPage(page) {
  currentPage = page;
  renderCatalog();
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function applyFilters() {
  const search = document
    .getElementById("searchInput")
    ?.value
    .toLowerCase() || "";

  filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search)
  );

  currentPage = 1;
  renderCatalog();
}

/*
=========================================
CART PAGE
=========================================
*/
function renderCart() {
  const box = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");

  if (!box || !totalEl) return;

  const cart = getCart();

  if (!cart.length) {
    box.innerHTML = `
      <div class="alert alert-light">
        Корзина пуста
      </div>
    `;
    totalEl.textContent = money(0);
    return;
  }

  let total = 0;

  box.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    const sum = product.price * item.qty;
    total += sum;

    return `
      <div class="cart-item">

        <div class="row align-items-center">

          <div class="col-md-2">
            <img src="${product.image}">
          </div>

          <div class="col-md-4">
            <h5>${product.name}</h5>
          </div>

          <div class="col-md-3 d-flex gap-2 align-items-center">
            <button
              class="btn btn-outline-dark"
              onclick="changeQty(${item.id}, -1)"
            >
              -
            </button>

            <strong>${item.qty}</strong>

            <button
              class="btn btn-outline-dark"
              onclick="changeQty(${item.id}, 1)"
            >
              +
            </button>
          </div>

          <div class="col-md-2 fw-bold">
            ${money(sum)}
          </div>

          <div class="col-md-1 text-end">
            <button
              class="btn btn-danger btn-sm"
              onclick="removeFromCart(${item.id})"
            >
              ×
            </button>
          </div>

        </div>

      </div>
    `;
  }).join("");

  totalEl.textContent = money(total);
}

/*
=========================================
CHECKOUT
=========================================
*/
function initCheckout() {
  const form = document.getElementById("checkoutForm");
  if (!form) return;

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const address = document.getElementById("address").value.trim();

    if (!name || !phone || !email || !address) {
      toast("Заполните обязательные поля");
      return;
    }

    toast("Заказ оформлен");

    localStorage.removeItem("cart");

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1500);
  });
}

/*
=========================================
SEARCH
=========================================
*/
function initSearch() {
  const input = document.getElementById("searchInput");
  if (!input) return;

  input.addEventListener("input", applyFilters);
}

/*
=========================================
INIT
=========================================
*/
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  updateFavoriteCount();

  renderHomeProducts();
  renderCatalog();
  renderCart();

  initCheckout();
  initSearch();
});