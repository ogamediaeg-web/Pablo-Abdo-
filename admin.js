import { auth, db } from "./firebase-config.js";
import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDoc,
  setDoc,
  onSnapshot,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const loginSection = document.getElementById("login-section");
const dashboardSection = document.getElementById("dashboard-section");
const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");

// Auth State Observer
onAuthStateChanged(auth, (user) => {
  if (user) {
    loginSection.classList.add("hidden");
    dashboardSection.classList.remove("hidden");
    initDashboard();
  } else {
    loginSection.classList.remove("hidden");
    dashboardSection.classList.add("hidden");
  }
});

// Login Handler
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  loginError.textContent = "";
  const email = document.getElementById("admin-email").value.trim();
  const password = document.getElementById("admin-password").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (err) {
    loginError.textContent = "خطأ في البريد الإلكتروني أو كلمة المرور (" + err.code + ")";
  }
});

// Logout Handler
document.getElementById("logout-btn").addEventListener("click", () => signOut(auth));

let dashboardInitialized = false;

function initDashboard() {
  if (dashboardInitialized) return;
  dashboardInitialized = true;

  loadSettings();
  listenToMenu();
  listenToRequests();
}

// Settings Management
async function loadSettings() {
  const snap = await getDoc(doc(db, "settings", "general"));
  if (snap.exists()) {
    const data = snap.data();
    document.getElementById("set-name").value = data.restaurantName || "Pablo & Abdo";
    document.getElementById("set-tagline").value = data.tagline || "";
    document.getElementById("set-whatsapp").value = data.whatsapp || "";
  }
}

document.getElementById("settings-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  await setDoc(doc(db, "settings", "general"), {
    restaurantName: document.getElementById("set-name").value.trim(),
    tagline: document.getElementById("set-tagline").value.trim(),
    whatsapp: document.getElementById("set-whatsapp").value.trim()
  });
  alert("تم حفظ الإعدادات بنجاح!");
});

// Add / Update Menu Item
const itemForm = document.getElementById("item-form");
const cancelEditBtn = document.getElementById("cancel-edit-btn");

itemForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById("item-id").value;
  const payload = {
    name: document.getElementById("item-name").value.trim(),
    category: document.getElementById("item-category").value.trim(),
    price: parseFloat(document.getElementById("item-price").value),
    image: document.getElementById("item-image").value.trim(),
    description: document.getElementById("item-desc").value.trim(),
    available: document.getElementById("item-available").checked
  };

  if (id) {
    await updateDoc(doc(db, "menu", id), payload);
  } else {
    await addDoc(collection(db, "menu"), payload);
  }

  resetItemForm();
});

cancelEditBtn.addEventListener("click", resetItemForm);

function resetItemForm() {
  itemForm.reset();
  document.getElementById("item-id").value = "";
  document.getElementById("item-available").checked = true;
  document.getElementById("form-title").textContent = "➕ إضافة صنف جديد";
  cancelEditBtn.classList.add("hidden");
}

// Listen to Menu Items
function listenToMenu() {
  onSnapshot(collection(db, "menu"), (snapshot) => {
    const tbody = document.getElementById("admin-menu-list");
    document.getElementById("items-count").textContent = snapshot.size;
    tbody.innerHTML = "";

    snapshot.forEach((docSnap) => {
      const item = docSnap.data();
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${item.name}</strong></td>
        <td>${item.category}</td>
        <td>${item.price} ج.م</td>
        <td>
          <span class="status-badge ${item.available !== false ? "status-on" : "status-off"}">
            ${item.available !== false ? "متاح" : "غير متاح"}
          </span>
        </td>
        <td>
          <button class="action-sm edit-sm">تعديل</button>
          <button class="action-sm del-sm">حذف</button>
        </td>
      `;

      tr.querySelector(".edit-sm").addEventListener("click", () => {
        document.getElementById("item-id").value = docSnap.id;
        document.getElementById("item-name").value = item.name;
        document.getElementById("item-category").value = item.category;
        document.getElementById("item-price").value = item.price;
        document.getElementById("item-image").value = item.image || "";
        document.getElementById("item-desc").value = item.description || "";
        document.getElementById("item-available").checked = item.available !== false;
        document.getElementById("form-title").textContent = "✏️ تعديل صنف";
        cancelEditBtn.classList.remove("hidden");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      tr.querySelector(".del-sm").addEventListener("click", async () => {
        if (confirm(`هل أنت متأكد من حذف "${item.name}"؟`)) {
          await deleteDoc(doc(db, "menu", docSnap.id));
        }
      });

      tbody.appendChild(tr);
    });
  });
}

// Listen to Table Requests (Waiter / Bill)
function listenToRequests() {
  const q = query(collection(db, "requests"), orderBy("createdAt", "desc"));
  onSnapshot(q, (snapshot) => {
    const container = document.getElementById("requests-list");
    if (snapshot.empty) {
      container.innerHTML = `<p class="muted">لا توجد طلبات حالياً</p>`;
      return;
    }

    container.innerHTML = "";
    snapshot.forEach((docSnap) => {
      const req = docSnap.data();
      const card = document.createElement("div");
      card.className = "req-card";
      card.innerHTML = `
        <div>
          <strong>${req.type === "waiter" ? "🔔 طلب ويتر" : "🧾 طلب حساب"}</strong>
          <div style="font-size:0.85rem;color:#94a3b8;">ترابيزة: ${req.table}</div>
        </div>
        <button class="action-sm del-sm">تم</button>
      `;
      card.querySelector("button").addEventListener("click", async () => {
        await deleteDoc(doc(db, "requests", docSnap.id));
      });
      container.appendChild(card);
    });
  });
}
