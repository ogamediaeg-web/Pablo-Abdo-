import { db, RESTAURANT_ID } from "./firebase.js";
import { initialCategories, initialProducts } from "./menu-data.js";
import { collection, doc, getDocs, getDoc, query, where, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const $=id=>document.getElementById(id);
let products=[],categories=[],settings={},cart=[],activeCategory="الكل",lang="ar";
const money=n=>`${Number(n||0).toLocaleString("en-US")} جنيه`;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(t){$("toast").textContent=t;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2500)}
function show(id){$(id).classList.add("show")}function hide(id){$(id).classList.remove("show")}
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>hide(b.dataset.close));
async function load(){
 try{
  const rid=RESTAURANT_ID;
  const [ps,cs,ss,rs]=await Promise.all([
   getDocs(query(collection(db,"restaurants",rid,"products"),where("published","==",true))),
   getDocs(query(collection(db,"restaurants",rid,"categories"),where("visible","==",true))),
   getDoc(doc(db,"restaurants",rid,"settings","main")),
   getDocs(query(collection(db,"restaurants",rid,"reviews"),where("status","==","approved")))
  ]);
  products=ps.docs.map(d=>({id:d.id,...d.data()}));
  categories=cs.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(a.order||0)-(b.order||0));
  settings=ss.exists()?ss.data():{};
  renderReviews(rs.docs.map(d=>d.data()));
 }catch(e){console.warn("Firebase load:",e)}
 if(!categories.length)categories=initialCategories.map((name,i)=>({id:String(i),name,visible:true,order:i}));
 if(!products.length)products=initialProducts.map((p,i)=>({id:"local"+i,...p,published:true,available:true}));
 applySettings();renderCategories();renderProducts();renderOffers();fillOrderOptions();
}
function applySettings(){
 if(settings.logoUrl)$("restaurantLogo").src=settings.logoUrl;
 if(settings.address)$("footerAddress").textContent=settings.address;
 if(settings.hours)$("footerHours").textContent=settings.hours;
}
function renderCategories(){
 $("categoryNav").innerHTML="";
 ["الكل",...categories.map(c=>c.name)].forEach(name=>{const b=document.createElement("button");b.textContent=name;b.className=name===activeCategory?"active":"";b.onclick=()=>{activeCategory=name;renderCategories();renderProducts()};$("categoryNav").append(b)});
}
function card(p){const img=p.imageUrl||p.image||"";const price=p.price==null?"السعر يحدد من المطعم":money(p.price);
 return `<article class="product-card"><img class="product-image" src="${esc(img)}" alt="${esc(p.name)}" onerror="this.style.visibility='hidden'"><div class="product-body"><h3>${esc(p.name)}</h3><p>${esc(p.description||"")}</p><div class="product-bottom"><span class="price">${price}</span><button class="add-btn" data-add="${esc(p.id)}">+ أضف</button></div></div></article>`;
}
function renderProducts(){
 const q=$("searchInput").value.trim().toLowerCase();
 const list=products.filter(p=>p.available!==false&&(activeCategory==="الكل"||p.category===activeCategory)&&(!q||`${p.name} ${p.description||""}`.toLowerCase().includes(q)));
 $("currentCategory").textContent=activeCategory==="الكل"?"كل الأصناف":activeCategory;
 $("productsGrid").innerHTML=list.length?list.map(card).join(""):'<div class="empty">مفيش أصناف مطابقة حاليًا.</div>';
 $("productsGrid").querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>openProduct(b.dataset.add));
}
function renderOffers(){const list=products.filter(p=>p.featured&&p.available!==false).slice(0,4);$("offersSection").style.display=list.length?"block":"none";$("offersGrid").innerHTML=list.map(card).join("");$("offersGrid").querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>openProduct(b.dataset.add))}
function openProduct(id){const p=products.find(x=>x.id===id);if(!p)return;const options=p.options||[];
 $("productDetails").innerHTML=`<img class="detail-img" src="${esc(p.imageUrl||p.image||"")}" onerror="this.style.display='none'"><h2>${esc(p.name)}</h2><p class="detail-desc">${esc(p.description||"")}</p>${options.length?`<div class="detail-options">${options.map((o,i)=>`<label><input type="radio" name="productOption" value="${i}" ${i===0?"checked":""}> ${esc(o.name)} — ${money(o.price)}</label>`).join("")}</div>`:""}<label>الكمية<input id="detailQty" type="number" min="1" value="1"></label><label>ملاحظات الصنف<textarea id="detailNote"></textarea></label><button id="detailAdd" class="primary-btn full">أضف للسلة</button>`;
 $("detailAdd").onclick=()=>{const option=options.length?options[Number(document.querySelector('[name="productOption"]:checked').value)]:null;const price=option?Number(option.price):Number(p.price||0);const qty=Math.max(1,Number($("detailQty").value||1));cart.push({id:p.id,name:p.name,option:option?.name||"",price,qty,note:$("detailNote").value});updateCart();hide("productModal");show("cartModal")};show("productModal");
}
function updateCart(){$("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);$("cartTotal").textContent=money(cart.reduce((s,x)=>s+x.price*x.qty,0));$("cartItems").innerHTML=cart.length?cart.map((x,i)=>`<div class="cart-line"><div><b>${esc(x.name)}</b><small> ${esc(x.option)} ${x.note?` • ${esc(x.note)}`:""}</small><div class="hint">${money(x.price)} × ${x.qty}</div></div><div class="qty-controls"><button data-minus="${i}">−</button>${x.qty}<button data-plus="${i}">+</button><button data-remove="${i}">×</button></div></div>`).join(""):'<p class="empty">السلة فاضية، اختار حاجة من المنيو.</p>';
 $("cartItems").querySelectorAll("[data-minus]").forEach(b=>b.onclick=()=>{let x=cart[+b.dataset.minus];x.qty--;if(x.qty<=0)cart.splice(+b.dataset.minus,1);updateCart()});
 $("cartItems").querySelectorAll("[data-plus]").forEach(b=>b.onclick=()=>{cart[+b.dataset.plus].qty++;updateCart()});
 $("cartItems").querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.remove,1);updateCart()});
}
function fillOrderOptions(){
 $("deliveryZone").innerHTML=(settings.deliveryZones||[]).filter(z=>z.enabled!==false).map(z=>`<option value="${esc(z.name)}" data-fee="${Number(z.fee||0)}">${esc(z.name)} — ${money(z.fee||0)}</option>`).join("");
 const n=Number(settings.tableCount||20);$("tableNumber").innerHTML=Array.from({length:n},(_,i)=>`<option>${i+1}</option>`).join("");
}
$("orderMode").onchange=()=>{$("deliveryFields").classList.toggle("hidden",$("orderMode").value!=="delivery");$("tableFields").classList.toggle("hidden",$("orderMode").value!=="dinein")};
$("cartOpen").onclick=()=>{updateCart();show("cartModal")};
$("searchInput").oninput=renderProducts;
$("langBtn").onclick=()=>toast("الواجهة الإنجليزية قيد التجهيز");
$("reviewOpen").onclick=()=>show("reviewModal");
$("submitReview").onclick=async()=>{const name=$("reviewName").value.trim(),text=$("reviewText").value.trim();if(!name||!text)return toast("اكتب الاسم والتقييم");try{await addDoc(collection(db,"restaurants",RESTAURANT_ID,"reviews"),{name,text,rating:Number($("reviewRating").value),status:"pending",createdAt:serverTimestamp()});hide("reviewModal");toast("شكرًا ليك! تقييمك هيراجع قبل النشر.");}catch(e){toast("تعذر إرسال التقييم حاليًا")}};
$("sendOrder").onclick=()=>{
 if(!cart.length)return toast("السلة فاضية");
 const name=$("customerName").value.trim(),phone=$("customerPhone").value.trim(),mode=$("orderMode").value;
 if(!name||!phone)return toast("اكتب الاسم ورقم الموبايل");
 if(mode==="delivery"&&!$("customerAddress").value.trim())return toast("اكتب عنوان التوصيل");
 const zone=$("deliveryZone").selectedOptions[0],fee=mode==="delivery"?Number(zone?.dataset.fee||0):0;
 const total=cart.reduce((s,x)=>s+x.price*x.qty,0)+fee;
 const lines=cart.map((x,i)=>`${i+1}) ${x.name}${x.option?" ("+x.option+")":""} × ${x.qty} = ${x.price*x.qty} ج${x.note?" | ملاحظة: "+x.note:""}`).join("\n");
 const modeText={delivery:"توصيل",pickup:"استلام من المطعم",dinein:"داخل المطعم"}[mode];
 const table=mode==="dinein"?`\nرقم الطاولة: ${$("tableNumber").value}`:"";
 const address=mode==="delivery"?`\nالعنوان: ${$("customerAddress").value}\nالمنطقة: ${zone?.value||""}\nالتوصيل: ${fee} ج`:"";
 const msg=`طلب جديد - بابلو & عبده\nالاسم: ${name}\nالموبايل: ${phone}\nنوع الطلب: ${modeText}${table}${address}\n\n${lines}\n\nطريقة الدفع: ${$("paymentMethod").value}\nملاحظات: ${$("orderNotes").value||"لا يوجد"}\nالإجمالي: ${total} جنيه`;
 const wa=settings.orderWhatsapp||"01124349186";const digits=wa.replace(/\D/g,"");window.open(`https://wa.me/${digits.startsWith("0")?"2"+digits:digits}?text=${encodeURIComponent(msg)}`,"_blank");
};
function renderReviews(list){$("reviewsList").innerHTML=list.length?list.map(r=>`<div class="review-card"><b>${esc(r.name)}</b><div class="stars">${"★".repeat(Math.max(1,Math.min(5,Number(r.rating)||5)))}</div><p>${esc(r.text)}</p></div>`).join(""):'<p class="hint">لسه مفيش تقييمات منشورة.</p>'}
load();