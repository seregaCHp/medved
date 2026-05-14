/*
=================================
ADMIN PANEL
=================================
*/

const ADMIN_LOGIN = "admin";
const ADMIN_PASSWORD = "12345";

/*
=================================
AUTH
=================================
*/
function adminLogin() {
  const form = document.getElementById("adminLoginForm");
  if (!form) return;

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const login = document
      .getElementById("adminLogin")
      .value
      .trim();

    const password = document
      .getElementById("adminPassword")
      .value
      .trim();

    /*
      TODO:
      fetch('/api/login')
      backend auth
      db check
    */

    if (
      login === ADMIN_LOGIN &&
      password === ADMIN_PASSWORD
    ) {
      localStorage.setItem("adminAuth", "true");
      window.location.href = "admin-panel.html";
    } else {
      alert("Неверный логин или пароль");
    }
  });
}

/*
=================================
CHECK AUTH
=================================
*/
function checkAuth() {
  const panel = document.querySelector(".admin-layout");
  if (!panel) return;

  const auth = localStorage.getItem("adminAuth");

  if (auth !== "true") {
    window.location.href = "admin-login.html";
  }
}

/*
=================================
LOGOUT
=================================
*/
function logout() {
  const btn = document.getElementById("logoutBtn");
  if (!btn) return;

  btn.addEventListener("click", function(e) {
    e.preventDefault();

    localStorage.removeItem("adminAuth");
    window.location.href = "admin-login.html";
  });
}

/*
=================================
PRODUCTS CRUD
=================================
*/
let adminProducts = JSON.parse(
  localStorage.getItem("adminProducts")
) || [
  {
    id: 1,
    name: "Спиннинг Bear River Pro",
    category: "Рыбалка",
    price: 12990
  },
  {
    id: 2,
    name: "Охотничий нож Медведь",
    category: "Охота",
    price: 7490
  }
];

function saveProducts() {
  localStorage.setItem(
    "adminProducts",
    JSON.stringify(adminProducts)
  );
}

function renderAdminProducts() {
  const tbody = document.getElementById("adminProducts");
  if (!tbody) return;

  tbody.innerHTML = adminProducts.map(product => `
    <tr>
      <td>${product.id}</td>
      <td>${product.name}</td>
      <td>${product.category}</td>
      <td>${product.price} ₽</td>
      <td class="text-end">
        <button
          onclick="deleteProduct(${product.id})"
          class="btn btn-danger btn-sm"
        >
          Удалить
        </button>
      </td>
    </tr>
  `).join("");
}

function addProduct() {
  const form = document.getElementById("productForm");
  if (!form) return;

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("productName").value;
    const category = document.getElementById("productCategory").value;
    const price = document.getElementById("productPrice").value;

    const product = {
      id: Date.now(),
      name,
      category,
      price
    };

    adminProducts.push(product);

    saveProducts();
    renderAdminProducts();

    form.reset();

    alert("Товар добавлен");
  });
}

function deleteProduct(id) {
  adminProducts = adminProducts.filter(
    product => product.id !== id
  );

  saveProducts();
  renderAdminProducts();
}

/*
=================================
ORDERS
=================================
*/
const orders = [
  {
    id: 1001,
    client: "Иван",
    status: "Принят",
    amount: 24990,
    date: "12.04.2026"
  },
  {
    id: 1002,
    client: "Алексей",
    status: "Собирается",
    amount: 12990,
    date: "14.04.2026"
  },
  {
    id: 1003,
    client: "Максим",
    status: "Отправлен",
    amount: 7990,
    date: "16.04.2026"
  }
];

function renderOrders() {
  const tbody = document.getElementById("ordersTable");
  if (!tbody) return;

  tbody.innerHTML = orders.map(order => `
    <tr>
      <td>#${order.id}</td>
      <td>${order.client}</td>
      <td>
        <select
          onchange="changeOrderStatus(${order.id}, this.value)"
          class="form-select"
        >
          <option ${order.status==="Принят"?"selected":""}>Принят</option>
          <option ${order.status==="Собирается"?"selected":""}>Собирается</option>
          <option ${order.status==="Отправлен"?"selected":""}>Отправлен</option>
          <option ${order.status==="Доставлен"?"selected":""}>Доставлен</option>
        </select>
      </td>
      <td>${order.amount} ₽</td>
      <td>${order.date}</td>
    </tr>
  `).join("");
}

function changeOrderStatus(id, status) {
  const order = orders.find(o => o.id === id);
  if (!order) return;

  order.status = status;
}

/*
=================================
INIT
=================================
*/
document.addEventListener("DOMContentLoaded", () => {
  adminLogin();
  checkAuth();
  logout();
  addProduct();
  renderAdminProducts();
  renderOrders();
});