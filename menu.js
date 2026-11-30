import { db, RESTAURANT_ID } from "./firebase.js";
import { initialCategories, initialProducts, defaultDeliveryZones } from "./menu-data.js";
import { collection, doc, getDocs, getDoc, query, where, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const $ = id => document.getElementById(id);
let products = [], categories = [], settings = {}, cart = [], activeCategory = null, lang = "ar";

const UI = {
  ar: {
    brand: 'بابلو <b>&amp;</b> عبده',
    langBtn: 'EN',
    cart: 'السلة',
    heroSub: 'اختار القسم اللي بتحبه واستكشف عالم من النكهات المميزة',
    searchAll: 'ابحث عن أي صنف في المنيو...',
    searchCat: 'ابحث داخل هذا القسم...',
    offersHeading: 'العروض والوجبات المميزة ⭐',
    categoriesHeading: 'أقسام المنيو',
    reviewsHeading: 'تقييمات وآراء العملاء',
    addReviewBtn: '+ أضف تقييمك',
    backBtn: 'كل الأقسام',
    viewCartBar: 'عرض السلة وإتمام الطلب',
    currency: 'جنيه',
    itemUnit: 'صنف',
    catUnit: 'قسم',
    addBtn: '+ أضف',
    startsFrom: 'يبدأ من',
    priceLbl: 'السعر',
    choicesLbl: 'اختيارات / أحجام',
    featuredBadge: 'مميز ⭐',
    chooseOption: 'اختر الحجم / النوع:',
    qty: 'الكمية',
    itemNote: 'ملاحظات على الصنف',
    itemNotePh: 'أي إضافة أو تعديل تحبه...',
    addToCart: 'إضافة إلى السلة',
    cartTitle: 'سلة الطلبات',
    total: 'الإجمالي',
    name: 'الاسم',
    phone: 'رقم الموبايل',
    mode: 'طريقة الاستلام',
    delivery: 'توصيل (دليفري)',
    pickup: 'استلام من المطعم',
    dinein: 'داخل المطعم (طاولة)',
    address: 'العنوان بالتفصيل',
    zone: 'منطقة التوصيل',
    table: 'رقم الطاولة',
    payment: 'طريقة الدفع',
    payCashDelivery: 'كاش عند الاستلام',
    payCashDinein: 'كاش داخل المطعم',
    payTransfer: 'تحويل بنكي / محفظة إلكترونية',
    orderNotes: 'ملاحظات على الطلب بالكامل',
    sendWa: 'إرسال الطلب عبر واتساب',
    transferHint: 'في حالة التحويل البنكي أو المحفظة الإلكترونية، يرجى إرفاق صورة إيصال التحويل في محادثة واتساب بعد فتحها.',
    emptyCart: 'السلة فاضية حاليًا.. اختار أكلك المفضل من المنيو.',
    noReviews: 'لسه مفيش تقييمات منشورة.. كن أول من يشاركنا رأيه!',
    noResults: 'مفيش أصناف مطابقة لبحثك حاليًا.',
    revTitle: 'أضف تقييمك',
    revName: 'اسمك',
    revRating: 'التقييم',
    revText: 'رأيك وتجربتك',
    revSubmit: 'إرسال التقييم',
    revHint: 'سيظهر تقييمك في المنيو فور مراجعته.'
  },
  en: {
    brand: 'Pablo <b>&amp;</b> Abdo',
    langBtn: 'عربي',
    cart: 'Cart',
    heroSub: 'Choose a category to explore our signature burgers, feteer, shawarma & drinks',
    searchAll: 'Search any dish in the menu...',
    searchCat: 'Search within this category...',
    offersHeading: 'Featured & Special Picks ⭐',
    categoriesHeading: 'Menu Categories',
    reviewsHeading: 'Customer Reviews',
    addReviewBtn: '+ Add Review',
    backBtn: 'All Categories',
    viewCartBar: 'View Cart & Checkout',
    currency: 'EGP',
    itemUnit: 'items',
    catUnit: 'categories',
    addBtn: '+ Add',
    startsFrom: 'From',
    priceLbl: 'Price',
    choicesLbl: 'options / sizes',
    featuredBadge: 'Featured ⭐',
    chooseOption: 'Choose Size / Option:',
    qty: 'Quantity',
    itemNote: 'Item Notes',
    itemNotePh: 'Any special instructions...',
    addToCart: 'Add to Cart',
    cartTitle: 'Your Order Cart',
    total: 'Total',
    name: 'Full Name',
    phone: 'Mobile Number',
    mode: 'Order Type',
    delivery: 'Delivery',
    pickup: 'Pickup from Restaurant',
    dinein: 'Dine-in (Table)',
    address: 'Delivery Address',
    zone: 'Delivery Zone',
    table: 'Table Number',
    payment: 'Payment Method',
    payCashDelivery: 'Cash on Delivery',
    payCashDinein: 'Cash at Restaurant',
    payTransfer: 'Bank Transfer / E-Wallet',
    orderNotes: 'Order Notes',
    sendWa: 'Send Order via WhatsApp',
    transferHint: 'For bank transfer or e-wallet, please attach the transfer screenshot in WhatsApp after opening.',
    emptyCart: 'Your cart is empty. Pick your favorite items from the menu!',
    noReviews: 'No published reviews yet. Be the first to share your experience!',
    noResults: 'No matching items found.',
    revTitle: 'Share Your Review',
    revName: 'Your Name',
    revRating: 'Rating',
    revText: 'Your Feedback',
    revSubmit: 'Submit Review',
    revHint: 'Your review will appear once approved.'
  }
};

const t = k => UI[lang][k] || UI.ar[k];
const pName = p => (lang === "en" && p.nameEn) ? p.nameEn : p.name;
const pDesc = p => (lang === "en" && p.descriptionEn) ? p.descriptionEn : (p.description || "");
const cName = c => (lang === "en" && c.nameEn) ? c.nameEn : c.name;
const oName = o => (lang === "en" && o.nameEn) ? o.nameEn : o.name;
const money = n => `${Number(n || 0).toLocaleString("en-US")} ${t("currency")}`;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function toast(msg) {
  $("toast").textContent = msg;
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
    console.warn("Using local menu data:", e);
  }

  if (!categories.length) {
    categories = initialCategories.map((c, i) => ({
      id: String(i), name: c.ar, nameEn: c.en, icon: c.icon, img: c.img, visible: true, order: i
    }));
  } else {
    // Enrich Firestore categories with bilingual names/icons if missing
    categories = categories.map(c => {
      const match = initialCategories.find(ic => ic.ar === c.name);
      return { ...c, nameEn: c.nameEn || match?.en || c.name, icon: c.icon || match?.icon || "🍽️", img: c.img || match?.img || "" };
    });
  }

  if (!products.length) {
    products = initialProducts.map((p, i) => ({ id: "local" + i, ...p, published: true, available: true }));
  } else {
    products = products.map(p => {
      const match = initialProducts.find(ip => ip.name === p.name);
      return {
        ...p,
        nameEn: p.nameEn || match?.nameEn || p.name,
        descriptionEn: p.descriptionEn || match?.descriptionEn || p.description || ""
      };
    });
  }

  applySettings();
  applyLanguage();
}

function applySettings() {
  const logo = settings.logoUrl || "Logo.jpg";
  $("bgLogoWatermark").src = logo;
  $("navLogo").src = logo;
  $("heroCircleLogo").src = logo;

  const pills = [];
  if (settings.address) {
    $("footerAddress").textContent = settings.address;
    $("footerAddress").classList.remove("hidden");
    pills.push(`📍 ${settings.address}`);
  }
  if (settings.hours) {
    $("footerHours").textContent = settings.hours;
    $("footerHours").classList.remove("hidden");
    pills.push(`🕒 ${settings.hours}`);
  }
  $("heroInfoPills").innerHTML = pills.map(x => `<span class="info-pill">${esc(x)}</span>`).join("");

  // Order modes controlled from Dashboard
  const modeSel = $("orderMode");
  const modes = [];
  if (settings.deliveryEnabled !== false) modes.push(`<option value="delivery">${t("delivery")}</option>`);
  if (settings.pickupEnabled !== false) modes.push(`<option value="pickup">${t("pickup")}</option>`);
  if (settings.dineinEnabled !== false) modes.push(`<option value="dinein">${t("dinein")}</option>`);
  modeSel.innerHTML = modes.join("") || `<option value="delivery">${t("delivery")}</option>`;
  syncOrderModeFields();

  // Delivery zones (Dashboard or fallback default random zones)
  const zonesList = (settings.deliveryZones && settings.deliveryZones.length)
    ? settings.deliveryZones.filter(z => z.enabled !== false)
    : defaultDeliveryZones;
  $("deliveryZone").innerHTML = zonesList.map(z => {
    const zTitle = (lang === "en" && z.nameEn) ? z.nameEn : z.name;
    return `<option value="${esc(z.name)}" data-fee="${Number(z.fee || 0)}">${esc(zTitle)} — ${money(z.fee || 0)}</option>`;
  }).join("");

  // Table numbers
  const n = Number(settings.tableCount || 20);
  $("tableNumber").innerHTML = Array.from({ length: n }, (_, i) =>
    `<option value="${i + 1}">${lang === "en" ? `Table ${i + 1}` : `طاولة ${i + 1}`}</option>`
  ).join("");
}

function applyLanguage() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  $("navBrandName").innerHTML = t("brand");
  $("heroTitle").innerHTML = lang === "ar" ? 'بابلو <span>&amp;</span> عبده' : 'Pablo <span>&amp;</span> Abdo';
  $("footerBrandName").innerHTML = t("brand");
  $("langBtn").textContent = t("langBtn");
  $("cartBtnLabel").textContent = t("cart");
  $("heroSubtitle").textContent = t("heroSub");
  $("globalSearchInput").placeholder = t("searchAll");
  $("catSearchInput").placeholder = t("searchCat");
  $("offersHeading").textContent = t("offersHeading");
  $("categoriesHeading").textContent = t("categoriesHeading");
  $("reviewsHeading").textContent = t("reviewsHeading");
  $("reviewOpen").textContent = t("addReviewBtn");
  $("backBtnText").textContent = t("backBtn");
  $("fcLabel").textContent = t("viewCartBar");

  // Modal labels
  $("cartModalTitle").textContent = t("cartTitle");
  $("cartTotalLabel").textContent = t("total");
  $("lblName").textContent = t("name");
  $("lblPhone").textContent = t("phone");
  $("lblMode").textContent = t("mode");
  $("lblAddress").textContent = t("address");
  $("lblZone").textContent = t("zone");
  $("lblTable").textContent = t("table");
  $("lblPayment").textContent = t("payment");
  $("lblOrderNotes").textContent = t("orderNotes");
  $("sendOrder").textContent = t("sendWa");
  $("transferHint").textContent = t("transferHint");

  $("paymentMethod").innerHTML = `
    <option value="كاش عند الاستلام">${t("payCashDelivery")}</option>
    <option value="كاش داخل المطعم">${t("payCashDinein")}</option>
    <option value="تحويل بنكي / محفظة إلكترونية">${t("payTransfer")}</option>
  `;

  $("reviewModalTitle").textContent = t("revTitle");
  $("lblRevName").textContent = t("revName");
  $("lblRevRating").textContent = t("revRating");
  $("lblRevText").textContent = t("revText");
  $("submitReview").textContent = t("revSubmit");
  $("revHint").textContent = t("revHint");

  applySettings();
  renderCategoriesHub();
  renderOffers();
  if (activeCategory) renderCategoryView();
  updateCart();
}

function renderCategoriesHub() {
  $("categoriesCountBadge").textContent = `${categories.length} ${t("catUnit")}`;
  $("categoriesHubGrid").innerHTML = categories.map(cat => {
    const count = products.filter(p => p.available !== false && p.category === cat.name).length;
    return `
      <button class="cat-hub-card" type="button" data-open-cat="${esc(cat.name)}">
        ${cat.img ? `<img class="cat-hub-bg" src="${esc(cat.img)}" alt="" loading="lazy" onerror="this.style.display='none'">` : ""}
        <div class="cat-hub-top">
          <span class="cat-hub-icon">${cat.icon || "🍽️"}</span>
          <span class="cat-hub-badge">${count} ${t("itemUnit")}</span>
        </div>
        <div class="cat-hub-bottom">
          <span class="cat-hub-name">${esc(cName(cat))}</span>
          <span class="cat-hub-arrow">${lang === "ar" ? "←" : "→"}</span>
        </div>
      </button>`;
  }).join("");

  $("categoriesHubGrid").querySelectorAll("[data-open-cat]").forEach(btn => {
    btn.onclick = () => openCategory(btn.dataset.openCat);
  });
}

function openCategory(catArName) {
  activeCategory = catArName;
  $("catSearchInput").value = "";
  $("homeView").classList.add("hidden");
  $("categoryView").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  renderCategoryView();
}

function closeCategory() {
  activeCategory = null;
  $("categoryView").classList.add("hidden");
  $("homeView").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCategoryView() {
  const catObj = categories.find(c => c.name === activeCategory);
  $("catViewKicker").textContent = catObj?.nameEn?.toUpperCase() || "CATEGORY";
  $("catViewTitle").textContent = catObj ? cName(catObj) : activeCategory;

  // Quick horizontal switcher
  $("quickCatBar").innerHTML = categories.map(c => `
    <button type="button" class="${c.name === activeCategory ? "active" : ""}" data-switch-cat="${esc(c.name)}">
      ${c.icon || ""} ${esc(cName(c))}
    </button>
  `).join("");
  $("quickCatBar").querySelectorAll("[data-switch-cat]").forEach(b => {
    b.onclick = () => {
      activeCategory = b.dataset.switchCat;
      $("catSearchInput").value = "";
      renderCategoryView();
    };
  });

  const q = $("catSearchInput").value.trim().toLowerCase();
  const list = products.filter(p =>
    p.available !== false &&
    p.category === activeCategory &&
    (!q || `${p.name} ${p.nameEn || ""} ${p.description || ""} ${p.descriptionEn || ""}`.toLowerCase().includes(q))
  );

  $("catViewCount").textContent = `${list.length} ${t("itemUnit")}`;
  $("categoryProductsGrid").innerHTML = list.length
    ? list.map(card).join("")
    : `<div class="empty">${t("noResults")}</div>`;
  bindCardEvents($("categoryProductsGrid"));
}

function card(p) {
  const img = p.imageUrl || p.image || "";
  const hasOptions = Array.isArray(p.options) && p.options.length > 0;
  const priceText = p.price == null ? (lang === "en" ? "Select option" : "حسب الاختيار") : money(p.price);

  return `
    <article class="product-card">
      <div class="card-media ${img ? "" : "no-img"}" data-open="${esc(p.id)}">
        ${img
          ? `<img src="${esc(img)}" alt="${esc(pName(p))}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
             <div class="media-fallback" style="display:none">🍽️</div>`
          : `<div class="media-fallback">🍽️</div>`
        }
        ${p.featured ? `<span class="badge-featured">${t("featuredBadge")}</span>` : ""}
      </div>
      <div class="product-body">
        <div>
          <h3 data-open="${esc(p.id)}">${esc(pName(p))}</h3>
          <p>${esc(pDesc(p))}</p>
          ${hasOptions ? `<span class="options-pill">${p.options.length} ${t("choicesLbl")}</span>` : ""}
        </div>
        <div class="product-bottom">
          <div class="price-wrap">
            <span class="price-label">${hasOptions ? t("startsFrom") : t("priceLbl")}</span>
            <span class="price">${priceText}</span>
          </div>
          <button class="add-btn" type="button" data-add="${esc(p.id)}">${t("addBtn")}</button>
        </div>
      </div>
    </article>`;
}

function bindCardEvents(container) {
  container.querySelectorAll("[data-add],[data-open]").forEach(el => {
    el.onclick = () => openProduct(el.dataset.add || el.dataset.open);
  });
}

function renderOffers() {
  if (settings.offersEnabled === false) {
    $("offersSection").classList.add("hidden");
    return;
  }
  const list = products.filter(p => p.featured && p.available !== false);
  $("offersSection").classList.toggle("hidden", !list.length);
  $("offersGrid").innerHTML = list.map(card).join("");
  bindCardEvents($("offersGrid"));
}

// Global Search on Home View
$("globalSearchInput").oninput = () => {
  const q = $("globalSearchInput").value.trim().toLowerCase();
  $("clearGlobalSearch").classList.toggle("hidden", !q);
  $("globalSearchSection").classList.toggle("hidden", !q);
  if (!q) return;

  const list = products.filter(p =>
    p.available !== false &&
    `${p.name} ${p.nameEn || ""} ${p.category} ${p.description || ""} ${p.descriptionEn || ""}`.toLowerCase().includes(q)
  );
  $("searchResultsCount").textContent = `${list.length} ${t("itemUnit")}`;
  $("globalSearchGrid").innerHTML = list.length ? list.map(card).join("") : `<div class="empty">${t("noResults")}</div>`;
  bindCardEvents($("globalSearchGrid"));
};
$("clearGlobalSearch").onclick = () => {
  $("globalSearchInput").value = "";
  $("globalSearchInput").oninput();
};
$("catSearchInput").oninput = renderCategoryView;

function openProduct(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const options = p.options || [];
  const img = p.imageUrl || p.image || "";

  $("productDetails").innerHTML = `
    ${img ? `<img class="detail-img" src="${esc(img)}" alt="${esc(pName(p))}" onerror="this.style.display='none'">` : ""}
    <div class="product-modal-body">
      <h2 style="margin:0 0 6px;font-size:21px">${esc(pName(p))}</h2>
      <p class="detail-desc">${esc(pDesc(p))}</p>
      ${options.length ? `
        <div style="font-weight:800;font-size:13px;margin-bottom:6px">${t("chooseOption")}</div>
        <div class="detail-options">
          ${options.map((o, i) => `
            <label class="option-item">
              <span class="option-item-right">
                <input type="radio" name="productOption" value="${i}" ${i === 0 ? "checked" : ""}>
                <span>${esc(oName(o))}</span>
              </span>
              <span class="option-price">${money(o.price)}</span>
            </label>`).join("")}
        </div>` : `<div style="margin-bottom:14px;font-weight:900;color:var(--pink);font-size:18px">${money(p.price)}</div>`}
      <label>${t("qty")}<input id="detailQty" type="number" min="1" value="1"></label>
      <label>${t("itemNote")}<textarea id="detailNote" rows="2" placeholder="${t("itemNotePh")}"></textarea></label>
      <button id="detailAdd" class="primary-btn full" type="button">${t("addToCart")}</button>
    </div>`;

  $("detailAdd").onclick = () => {
    const option = options.length ? options[Number(document.querySelector('[name="productOption"]:checked').value)] : null;
    const price = option ? Number(option.price) : Number(p.price || 0);
    const qty = Math.max(1, Number($("detailQty").value || 1));
    cart.push({
      id: p.id,
      name: p.name,
      nameEn: p.nameEn || p.name,
      option: option ? option.name : "",
      optionEn: option ? (option.nameEn || option.name) : "",
      price,
      qty,
      note: $("detailNote").value.trim()
    });
    updateCart();
    hide("productModal");
    toast(lang === "en" ? `Added "${pName(p)}" to cart` : `تمت إضافة "${p.name}" للسلة`);
  };
  show("productModal");
}

function updateCart() {
  const count = cart.reduce((s, x) => s + x.qty, 0);
  const subtotal = cart.reduce((s, x) => s + x.price * x.qty, 0);

  $("cartCount").textContent = count;
  $("cartTotal").textContent = money(subtotal);
  $("floatingCartBar").classList.toggle("hidden", count === 0);
  $("fcCount").textContent = count;
  $("fcTotal").textContent = money(subtotal);

  $("cartItems").innerHTML = cart.length
    ? cart.map((x, i) => {
      const itemTitle = lang === "en" ? x.nameEn : x.name;
      const optTitle = lang === "en" ? x.optionEn : x.option;
      return `
        <div class="cart-line">
          <div>
            <b>${esc(itemTitle)}</b>
            ${optTitle ? `<div style="font-size:12px;color:var(--blue)">${esc(optTitle)}</div>` : ""}
            ${x.note ? `<div class="hint" style="text-align:start">${esc(x.note)}</div>` : ""}
            <div style="font-size:12.5px;color:var(--pink);font-weight:800;margin-top:2px">${money(x.price * x.qty)}</div>
          </div>
          <div class="qty-controls">
            <button type="button" data-minus="${i}">−</button>
            <span>${x.qty}</span>
            <button type="button" data-plus="${i}">+</button>
            <button type="button" data-remove="${i}" style="color:#ff8e9e">×</button>
          </div>
        </div>`;
    }).join("")
    : `<p class="empty">${t("emptyCart")}</p>`;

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

function syncOrderModeFields() {
  const mode = $("orderMode").value;
  $("deliveryFields").classList.toggle("hidden", mode !== "delivery");
  $("tableFields").classList.toggle("hidden", mode !== "dinein");
}

$("orderMode").onchange = syncOrderModeFields;
$("homeBtn").onclick = closeCategory;
$("backToCategories").onclick = closeCategory;
$("cartOpen").onclick = () => { updateCart(); show("cartModal"); };
$("floatingCartBtn").onclick = () => { updateCart(); show("cartModal"); };
$("langBtn").onclick = () => {
  lang = lang === "ar" ? "en" : "ar";
  applyLanguage();
};
$("reviewOpen").onclick = () => show("reviewModal");

$("submitReview").onclick = async () => {
  const name = $("reviewName").value.trim(), text = $("reviewText").value.trim();
  if (!name || !text) return toast(lang === "en" ? "Please enter your name and review" : "اكتب الاسم والتقييم");
  try {
    await addDoc(collection(db, "restaurants", RESTAURANT_ID, "reviews"), {
      name, text, rating: Number($("reviewRating").value), status: "pending", createdAt: serverTimestamp()
    });
    $("reviewName").value = "";
    $("reviewText").value = "";
    hide("reviewModal");
    toast(lang === "en" ? "Thank you! Your review is pending approval." : "شكرًا ليك! تقييمك هيظهر بعد المراجعة.");
  } catch (e) {
    toast(lang === "en" ? "Could not submit review right now" : "تعذر إرسال التقييم حاليًا");
  }
};

$("sendOrder").onclick = () => {
  if (!cart.length) return toast(t("emptyCart"));
  const name = $("customerName").value.trim(), phone = $("customerPhone").value.trim(), mode = $("orderMode").value;
  if (!name || !phone) return toast(lang === "en" ? "Please enter name & phone" : "اكتب الاسم ورقم الموبايل");
  if (mode === "delivery" && !$("customerAddress").value.trim()) return toast(lang === "en" ? "Please enter delivery address" : "اكتب عنوان التوصيل");

  const zone = $("deliveryZone").selectedOptions[0];
  const fee = mode === "delivery" ? Number(zone?.dataset.fee || 0) : 0;
  const subtotal = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const total = subtotal + fee;

  const lines = cart.map((x, i) => `${i + 1}) ${x.name}${x.option ? " (" + x.option + ")" : ""} × ${x.qty} = ${x.price * x.qty} ج${x.note ? " | ملاحظة: " + x.note : ""}`).join("\n");
  const modeText = { delivery: "توصيل", pickup: "استلام من المطعم", dinein: "داخل المطعم" }[mode];
  const table = mode === "dinein" ? `\nرقم الطاولة: ${$("tableNumber").value}` : "";
  const address = mode === "delivery" ? `\nالعنوان: ${$("customerAddress").value}${zone?.value ? `\nالمنطقة: ${zone.value}\nالتوصيل: ${fee} ج` : ""}` : "";
  const payVal = $("paymentMethod").value;
  const transferNote = payVal.includes("تحويل") ? "\n(مرفق صورة إيصال التحويل)" : "";

  const msg = `طلب جديد - بابلو & عبده\nالاسم: ${name}\nالموبايل: ${phone}\nنوع الطلب: ${modeText}${table}${address}\n\n${lines}\n\nطريقة الدفع: ${payVal}${transferNote}\nملاحظات: ${$("orderNotes").value || "لا يوجد"}\nالإجمالي: ${total} جنيه`;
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
    : `<p class="hint">${t("noReviews")}</p>`;
}

load();
