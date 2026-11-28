import { db } from "./firebase-config.js";
import {
  collection,
  getDocs,
  doc,
  getDoc,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

let menuItems = [];
let cart = [];
let whatsappNumber = "201000000000"; // Default fallback, updated from Firestore settings

const menuContainer = document.getElementById("menu-container");
const categoriesContainer = document.getElementById("categories-container");
const cartCount = document.getElementById("cart-count");
const cartTotalPreview = document.getElementById("cart-total-preview");
const modalTotal = document.getElementById("modal-total");
const cartItemsList = document.getElementById("cart-items-list");
const cartModal = document.getElementById("cart-modal");

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

async function loadSettings() {
  try {
    const settingsSnap = await getDoc(doc(db, "settings", "general"));
    if (settingsSnap.exists()) {
      const data = settingsSnap.data();
      if (data.restaurantName) {
        document.getElementById("restaurant-name").textContent = data.restaurantName;
        document.title = `${data.restaurantName} | المنيو الإلكتروني`;
      }
      if (data.tagline) {
        document.getElementById("restaurant-tagline").textContent = data.tagline;
      }
      if (data.whatsapp) {
        whatsappNumber = data.whatsapp.replace(/[^0-9]/g, "");
      }
    }
  } catch (err) {
    console.error("Error loading settings:", err);
  }
}

async function loadMenu() {
  try {
    const snapshot = await getDocs(collection(db, "menu"));
    menuItems = [];
    snapshot.forEach((docSnap) => {
      const item = { id: docSnap.id, ...docSnap.data() };
      if (item.available !== false) {
        menuItems.push(item);
      }
    });

    if (menuItems.length === 0) {
      menuContainer.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#94a3b8;">لا توجد أصناف مضافة بعد. أضف أصنافك من لوحة التحكم (admin.html).</p>`;
      return;
    }

    renderCategories();
    renderMenu("all");
  } catch (err) {
    console.error("Error loading menu:", err);
    menuContainer.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#ef4444;">حدث خطأ أثناء تحميل المنيو. تأكد من إعدادات Firestore.</p>`;
  }
}

function renderCategories() {
  const categories = ["all", ...new Set(menuItems.map((i) => i.category).filter(Boolean))];
  categoriesContainer.innerHTML = categories
    .map(
      (cat) =>
        `<button class="cat-btn ${cat === "all" ? "active" : ""}" data-cat="${cat}">${
          cat === "all" ? "الكل" : cat
        }</button>`
    )
    .join("");

  categoriesContainer.querySelectorAll(".cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      categoriesContainer.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderMenu(btn.dataset.cat);
    });
  });
}

function renderMenu(category) {
  const filtered =
    category === "all" ? menuItems : menuItems.filter((item) => item.category === category);

  menuContainer.innerHTML = filtered
    .map(
      (item) => `
      <div class="menu-card">
        ${
          item.image
            ? `<img src="${item.image}" alt="${item.name}" loading="lazy" />`
            : ""
        }
        <div class="card-body">
          <div class="card-title">${item.name}</div>
          <div class="card-desc">${item.description || ""}</div>
          <div class="card-footer">
            <span class="price">${item.price} ج.م</span>
            <button class="add-btn" data-id="${item.id}">+ أضف</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  menuContainer.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(btn.dataset.id));
  });
}

function addToCart(id) {
  const item = menuItems.find((i) => i.id === id);
  if (!item) return;

  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  updateCartUI();
  showToast(`تمت إضافة "${item.name}" للسلة`);
}

function updateQty(id, delta) {
  const idx = cart.findIndex((c) => c.id === id);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  updateCartUI();
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = totalQty;
  cartTotalPreview.textContent = `${totalPrice} ج.م`;
  modalTotal.textContent = `${totalPrice} ج.م`;

  if (cart.length === 0) {
    cartItemsList.innerHTML = `<p class="empty-msg">السلة فارغة حالياً</p>`;
    return;
  }

  cartItemsList.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <div style="font-size:0.85rem;color:#94a3b8;">${item.price} ج.م × ${item.qty} = ${
        item.price * item.qty
      } ج.م</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" data-id="${item.id}" data-delta="-1">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
        </div>
      </div>
    `
    )
    .join("");

  cartItemsList.querySelectorAll(".qty-btn").forEach((btn) => {
    btn.addEventListener("click", () =>
      updateQty(btn.dataset.id, parseInt(btn.dataset.delta, 10))
    );
  });
}

// Waiter & Bill Requests (saved to Firestore + alert)
async function sendServiceRequest(type) {
  const table = document.getElementById("table-number").value.trim() || "غير محدد";
  try {
    await addDoc(collection(db, "requests"), {
      type,
      table,
      status: "pending",
      createdAt: serverTimestamp()
    });
    showToast(
      type === "waiter"
        ? `تم إرسال طلب الويتر لترابيزة (${table})`
        : `تم إرسال طلب الحساب لترابيزة (${table})`
    );
  } catch (err) {
    console.error(err);
    showToast("تم تسجيل طلبك، برجاء إبلاغ الكاشير إذا تأخر الرد");
  }
}

document.getElementById("call-waiter-btn").addEventListener("click", () => sendServiceRequest("waiter"));
document.getElementById("request-bill-btn").addEventListener("click", () => sendServiceRequest("bill"));

document.getElementById("open-cart-btn").addEventListener("click", () => cartModal.classList.add("open"));
document.getElementById("close-cart-btn").addEventListener("click", () => cartModal.classList.remove("open"));

document.getElementById("send-whatsapp-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("السلة فارغة! اختر أصنافاً أولاً");
    return;
  }

  const table = document.getElementById("table-number").value.trim();
  const customerName = document.getElementById("customer-name").value.trim();
  const note = document.getElementById("order-note").value.trim();
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  let msg = `*طلب جديد من المنيو الإلكتروني* 🍽️
`;
  if (customerName) msg += `👤 *الاسم:* ${customerName}
`;
  if (table) msg += `🪑 *رقم الترابيزة:* ${table}
`;
  msg += `
*الأصناف المطلوبة:*
`;

  cart.forEach((item, index) => {
    msg += `${index + 1}. ${item.name} (${item.qty} × ${item.price} ج.م) = ${
      item.qty * item.price
    } ج.م
`;
  });

  msg += `
💰 *الإجمالي الكلي:* ${totalPrice} ج.م`;
  if (note) msg += `
📝 *ملاحظات:* ${note}`;

  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
});

loadSettings();
loadMenu();
