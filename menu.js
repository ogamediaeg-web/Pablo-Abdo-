import { db, RESTAURANT_ID } from "./firebase.js";
import { initialCategories, initialProducts } from "./menu-data.js";
import { collection, doc, getDocs, getDoc, query, where, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const $ = id => document.getElementById(id);
let products = [], categories = [], settings = {}, cart = [], activeCategory = "الكل", lang = "ar";

const money = n => `${Number(n || 0).toLocaleString("en-US")} جنيه`;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function toast(t) {
  $("toast").textContent = t;
  $("toast").classList.add("show");
  setTimeout(() => $("toast").classList.remove("show"), 2600);
}
function show(id) { $(id).classList.add("show"); }
function hide(id) { $(id).classList.remove("show"); }

document.querySelectorAll("[data-close]").forEach(b => b.onclick = () => hide(b.dataset.close));
document.querySelectorAll(".modal").forEach(m => m.onclick = e => { if (e.target === m) m.classList.remove("show"); });

async function load() {
  try {
    const rid = RESTAURANT_ID;
    const [ps, cs, ss, rs] = await Promise.all([
      getDocs(query(collection(db, "restaurants", rid, "products"), where("published", "==", true))),
      getDocs(query(collection(db, "restaurants", rid, "categories"), where("visible", "==", true))),
      getDoc(doc(db, "restaurants", rid, "settings", "main")),
      getDocs(query(collection(db, "restaurants", rid, "reviews"), where("status", "==", "approved")))
    ]);
    products = ps.docs.map(d => ({ id: d.id, ...d.data() }));
    categories = cs.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (a.order || 0) - (b.order || 0));
    settings = ss.exists() ? ss.data() : {};
    renderReviews(rs.docs.map(d => d.data()));
  } catch (e) {
    console.warn("Firebase fallback to local menu-data:", e);
  }
  if (!categories.length) categories = initialCategories.map((name, i) => ({ id: String(i), name, visible: true, order: i }));
  if (!products.length) products = initialProducts.map((p, i) => ({ id: "local" + i, ...p, published: true, available: true }));

  applySettings();
  renderCategories();
  renderProducts();
  renderOffers();
  fillOrderOptions();
}

function applySettings() {
  if (settings.logoUrl) $("restaurantLogo").src = settings.logoUrl;
  if (settings.address) $("footerAddress").textContent = settings.address;
  if (settings.hours) $("footerHours").textContent = settings.hours;
}

function renderCategories() {
  $("categoryNav").innerHTML = "";
  ["الكل", ...categories.map(c => c.name)].forEach(name => {
    const b = document.createElement("button");
    b.textContent = name;
    b.className = name === activeCategory ? "active" : "";
    b.onclick = () => {
      activeCategory = name;
      renderCategories();
      renderProducts();
      const target = document.querySelector(".catalog-section");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    $("categoryNav").append(b);
  });
}

function card(p) {
  const img = p.imageUrl || p.image || "";
  const hasOptions = Array.isArray(p.options) && p.options.length > 0;
  const priceText = p.price == null ? "حسب الاختيار" : money(p.price);
  const priceLabel = hasOptions ? "يبدأ من" : "السعر";

  return `
    <article class="product-card">
      <div class="card-media ${img ? "" : "no-img"}" data-open="${esc(p.id)}">
        ${img
          ? `<img src="${esc(img)}" alt="${esc(p.name)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
             <div class="media-fallback" style="display:none">🍽️</div>`
          : `<div class="media-fallback">🍽️</div>`
        }
        <div class="card-badges">
          ${p.featured ? `<span class="badge-tag badge-featured">مميز ⭐</span>` : `<span></span>`}
          <span class="badge-tag">${esc(p.category)}</span>
        </div>
      </div>
      <div class="product-body">
        <div>
          <div class="product-title-row">
            <h3 data-open="${esc(p.id)}">${esc(p.name)}</h3>
          </div>
          <p>${esc(p.description || "مُحضّر طازجًا بأجود المكونات من مطبخ بابلو & عبده")}</p>
          ${hasOptions ? `<span class="options-hint">${p.options.length} اختيارات / أحجام</span>` : ""}
        </div>
        <div class="product-bottom">
          <div class="price-wrap">
            <span class="price-label">${priceLabel}</span>
            <span class="price">${priceText}</span>
          </div>
          <button class="add-btn" data-add="${esc(p.id)}">+ أضف</button>
        </div>
      </div>
    </article>`;
}

function bindCardEvents(container) {
  container.querySelectorAll("[data-add],[data-open]").forEach(el => {
    el.onclick = () => openProduct(el.dataset.add || el.dataset.open);
  });
}

function renderProducts() {
  const q = $("searchInput").value.trim().toLowerCase();
  $("clearSearch").classList.toggle("hidden", !q);

  const list = products.filter(p =>
    p.available !== false &&
    (activeCategory === "الكل" || p.category === activeCategory) &&
    (!q || `${p.name} ${p.category} ${p.description || ""}`.toLowerCase().includes(q))
  );

  $("currentCategory").textContent = activeCategory === "الكل" ? "كل الأصناف" : activeCategory;
  $("itemsCounter").textContent = `${list.length} صنف`;

  if (!list.length) {
    $("productsGrid").innerHTML = '<div class="empty">مفيش أصناف مطابقة لبحثك حاليًا.. جرب كلمة تانية.</div>';
    return;
  }

  // Group by category when viewing "الكل" and not searching
  if (activeCategory === "الكل" && !q) {
    const groupedHtml = categories.map(cat => {
      const catItems = list.filter(p => p.category === cat.name);
      if (!catItems.length) return "";
      return `
        <div class="cat-group-title">
          <h3>${esc(cat.name)}</h3>
          <span>${catItems.length} صنف</span>
        </div>
        ${catItems.map(card).join("")}
      `;
    }).join("");
    $("productsGrid").innerHTML = groupedHtml || list.map(card).join("");
  } else {
    $("productsGrid").innerHTML = list.map(card).join("");
  }

  bindCardEvents($("productsGrid"));
}

function renderOffers() {
  const list = products.filter(p => p.featured && p.available !== false).slice(0, 4);
  $("offersSection").style.display = list.length ? "block" : "none";
  $("offersGrid").innerHTML = list.map(card).join("");
  bindCardEvents($("offersGrid"));
}

function openProduct(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const options = p.options || [];
  const img = p.imageUrl || p.image || "";

  $("productDetails").innerHTML = `
    ${img ? `<img class="detail-img" src="${esc(img)}" alt="${esc(p.name)}" onerror="this.style.display='none'">` : ""}
    <div class="product-modal-body">
      <span class="kicker">${esc(p.category)}</span>
      <h2 style="margin:2px 0 6px;font-size:22px">${esc(p.name)}</h2>
      <p class="detail-desc">${esc(p.description || "")}</p>
      ${options.length ? `
        <div style="font-weight:800;font-size:13px;margin-bottom:6px;color:#fff">اختر الحجم / النوع:</div>
        <div class="detail-options">
          ${options.map((o, i) => `
            <label class="option-item">
              <span class="option-item-right">
                <input type="radio" name="productOption" value="${i}" ${i === 0 ? "checked" : ""}>
                <span>${esc(o.name)}</span>
              </span>
              <span class="option-price">${money(o.price)}</span>
            </label>`).join("")}
        </div>` : `<div style="margin-bottom:14px;font-weight:900;color:var(--pink);font-size:18px">${money(p.price)}</div>`}
      <label>الكمية<input id="detailQty" type="number" min="1" value="1"></label>
      <label>ملاحظات على الصنف<textarea id="detailNote" rows="2" placeholder="أي إضافة أو تعديل تحبه..."></textarea></label>
      <button id="detailAdd" class="primary-btn full">إضافة إلى السلة</button>
    </div>`;

  $("detailAdd").onclick = () => {
    const option = options.length ? options[Number(document.querySelector('[name="productOption"]:checked').value)] : null;
    const price = option ? Number(option.price) : Number(p.price || 0);
    const qty = Math.max(1, Number($("detailQty").value || 1));
    cart.push({ id: p.id, name: p.name, option: option?.name || "", price, qty, note: $("detailNote").value.trim() });
    updateCart();
    hide("productModal");
    toast(`تمت إضافة "${p.name}" للسلة`);
  };
  show("productModal");
}

function updateCart() {
  const count = cart.reduce((s, x) => s + x.qty, 0);
  const subtotal = cart.reduce((s, x) => s + x.price * x.qty, 0);

  $("cartCount").textContent = count;
  $("cartTotal").textContent = money(subtotal);

  // Floating bar
  $("floatingCartBar").classList.toggle("hidden", count === 0);
  $("fcCount").textContent = count;
  $("fcTotal").textContent = money(subtotal);

  $("cartItems").innerHTML = cart.length
    ? cart.map((x, i) => `
      <div class="cart-line">
        <div>
          <b>${esc(x.name)}</b>
          ${x.option ? `<div style="font-size:12px;color:var(--blue)">${esc(x.option)}</div>` : ""}
          ${x.note ? `<div class="hint" style="text-align:right">ملاحظة: ${esc(x.note)}</div>` : ""}
          <div style="font-size:12px;color:var(--pink);font-weight:800;margin-top:2px">${money(x.price * x.qty)}</div>
        </div>
        <div class="qty-controls">
          <button data-minus="${i}">−</button>
          <span>${x.qty}</span>
          <button data-plus="${i}">+</button>
          <button data-remove="${i}" style="color:#ff8e9e">×</button>
        </div>
      </div>`).join("")
    : '<p class="empty">السلة فاضية حاليًا.. اختار أكلك المفضل من المنيو.</p>';

  $("cartItems").querySelectorAll("[data-minus]").forEach(b => b.onclick = () => {
    let x = cart[+b.dataset.minus];
    x.qty--;
    if (x.qty <= 0) cart.splice(+b.dataset.minus, 1);
    updateCart();
  });
  $("cartItems").querySelectorAll("[data-plus]").forEach(b => b.onclick = () => {
    cart[+b.dataset.plus].qty++;
    updateCart();
  });
  $("cartItems").querySelectorAll("[data-remove]").forEach(b => b.onclick = () => {
    cart.splice(+b.dataset.remove, 1);
    updateCart();
  });
}

function fillOrderOptions() {
  $("deliveryZone").innerHTML = (settings.deliveryZones || [])
    .filter(z => z.enabled !== false)
    .map(z => `<option value="${esc(z.name)}" data-fee="${Number(z.fee || 0)}">${esc(z.name)} — ${money(z.fee || 0)}</option>`)
    .join("");
  const n = Number(settings.tableCount || 20);
  $("tableNumber").innerHTML = Array.from({ length: n }, (_, i) => `<option>طاولة ${i + 1}</option>`).join("");
}

$("orderMode").onchange = () => {
  $("deliveryFields").classList.toggle("hidden", $("orderMode").value !== "delivery");
  $("tableFields").classList.toggle("hidden", $("orderMode").value !== "dinein");
};
$("cartOpen").onclick = () => { updateCart(); show("cartModal"); };
$("floatingCartBtn").onclick = () => { updateCart(); show("cartModal"); };
$("searchInput").oninput = renderProducts;
$("clearSearch").onclick = () => { $("searchInput").value = ""; renderProducts(); };
$("searchToggle").onclick = () => { $("searchInput").focus(); $("searchInput").scrollIntoView({ behavior: "smooth", block: "center" }); };
$("langBtn").onclick = () => toast("الواجهة الإنجليزية قيد التجهيز");
$("reviewOpen").onclick = () => show("reviewModal");

$("submitReview").onclick = async () => {
  const name = $("reviewName").value.trim(), text = $("reviewText").value.trim();
  if (!name || !text) return toast("اكتب الاسم والتقييم");
  try {
    await addDoc(collection(db, "restaurants", RESTAURANT_ID, "reviews"), {
      name, text, rating: Number($("reviewRating").value), status: "pending", createdAt: serverTimestamp()
    });
    $("reviewName").value = "";
    $("reviewText").value = "";
    hide("reviewModal");
    toast("شكرًا ليك! تقييمك هيظهر بعد المراجعة.");
  } catch (e) {
    toast("تعذر إرسال التقييم حاليًا");
  }
};

$("sendOrder").onclick = () => {
  if (!cart.length) return toast("السلة فاضية");
  const name = $("customerName").value.trim(), phone = $("customerPhone").value.trim(), mode = $("orderMode").value;
  if (!name || !phone) return toast("اكتب الاسم ورقم الموبايل");
  if (mode === "delivery" && !$("customerAddress").value.trim()) return toast("اكتب عنوان التوصيل");

  const zone = $("deliveryZone").selectedOptions[0];
  const fee = mode === "delivery" ? Number(zone?.dataset.fee || 0) : 0;
  const subtotal = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const total = subtotal + fee;

  const lines = cart.map((x, i) => `${i + 1}) ${x.name}${x.option ? " (" + x.option + ")" : ""} × ${x.qty} = ${x.price * x.qty} ج${x.note ? " | ملاحظة: " + x.note : ""}`).join("\n");
  const modeText = { delivery: "توصيل", pickup: "استلام من المطعم", dinein: "داخل المطعم" }[mode];
  const table = mode === "dinein" ? `\nرقم الطاولة: ${$("tableNumber").value}` : "";
  const address = mode === "delivery" ? `\nالعنوان: ${$("customerAddress").value}${zone?.value ? `\nالمنطقة: ${zone.value}\nالتوصيل: ${fee} ج` : ""}` : "";

  const msg = `طلب جديد - بابلو & عبده\nالاسم: ${name}\nالموبايل: ${phone}\nنوع الطلب: ${modeText}${table}${address}\n\n${lines}\n\nطريقة الدفع: ${$("paymentMethod").value}\nملاحظات: ${$("orderNotes").value || "لا يوجد"}\nالإجمالي: ${total} جنيه`;
  const wa = settings.orderWhatsapp || "01124349186";
  const digits = wa.replace(/\D/g, "");
  window.open(`https://wa.me/${digits.startsWith("0") ? "2" + digits : digits}?text=${encodeURIComponent(msg)}`, "_blank");
};

function renderReviews(list) {
  $("reviewsList").innerHTML = list.length
    ? list.map(r => `
      <div class="review-card">
        <div class="review-head">
          <b>${esc(r.name)}</b>
          <div class="stars">${"★".repeat(Math.max(1, Math.min(5, Number(r.rating) || 5)))}</div>
        </div>
        <p>${esc(r.text)}</p>
      </div>`).join("")
    : '<p class="hint">لسه مفيش تقييمات منشورة.. كن أول من يشاركنا رأيه!</p>';
}

load();
