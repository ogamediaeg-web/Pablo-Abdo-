import {auth,db,storage,RESTAURANT_ID,ADMIN_EMAIL} from "./firebase.js";
import {initialCategories, initialProducts, defaultDeliveryZones} from "./menu-data.js";
import {signInWithEmailAndPassword,onAuthStateChanged,signOut} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import {collection,doc,getDocs,getDoc,setDoc,addDoc,updateDoc,deleteDoc,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";
import {ref,uploadBytes,getDownloadURL} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-storage.js";

const $=id=>document.getElementById(id),sub=n=>collection(db,"restaurants",RESTAURANT_ID,n),rid=(c,id)=>doc(db,"restaurants",RESTAURANT_ID,c,id);
let products=[],categories=[],reviews=[],zones=[];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(s){$("toast").textContent=s;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2600)}

$("loginBtn").onclick=async()=>{try{await signInWithEmailAndPassword(auth,$("email").value.trim(),$("password").value)}catch(e){$("loginError").textContent="تعذر تسجيل الدخول. راجع البريد وكلمة المرور."}};
$("logoutBtn").onclick=()=>signOut(auth);

onAuthStateChanged(auth,async user=>{
  if(user&&user.email===ADMIN_EMAIL){
    $("loginPanel").classList.add("hidden");
    $("dashboardPanel").classList.remove("hidden");
    $("logoutBtn").classList.remove("hidden");
    await refresh();
  }else{
    $("dashboardPanel").classList.add("hidden");
    $("loginPanel").classList.remove("hidden");
    $("logoutBtn").classList.add("hidden");
    if(user)await signOut(auth);
  }
});

async function refresh(){
  const [p,c,r,s]=await Promise.all([getDocs(sub("products")),getDocs(sub("categories")),getDocs(sub("reviews")),getDoc(rid("settings","main"))]);
  products=p.docs.map(d=>({id:d.id,...d.data()}));
  categories=c.docs.map(d=>({id:d.id,...d.data()}));
  reviews=r.docs.map(d=>({id:d.id,...d.data()}));
  renderProducts();renderCategories();renderReviews();
  loadSettings(s.exists()?s.data():{});
}

function renderProducts(){
  const q=$("productFilter").value?.toLowerCase()||"";
  const list=products.filter(p=>`${p.name||""} ${p.nameEn||""} ${p.category||""}`.toLowerCase().includes(q));
  $("productsTable").innerHTML=list.length?`<div class="table-wrap"><table><thead><tr><th>الصنف</th><th>القسم</th><th>السعر</th><th>الحالة</th><th>إجراءات</th></tr></thead><tbody>${list.map(p=>`<tr><td><b>${esc(p.name)}</b><br><small style="color:#9ca3af">${esc(p.nameEn||"")}</small></td><td>${esc(p.category)}</td><td>${p.price??"حسب الاختيار"}</td><td>${p.published===false?"مخفي":"ظاهر"} / ${p.available===false?"غير متاح":"متاح"} ${p.featured?"⭐":""}</td><td><button class="small-btn" data-edit="${p.id}">تعديل</button><button class="small-btn danger" data-delete="${p.id}">حذف</button></td></tr>`).join("")}</tbody></table></div>`:'<p style="color:#aaa">لا توجد أصناف محفوظة في قاعدة البيانات بعد. اضغط "استيراد المنيو الافتراضي" لرفع كل الأصناف بضغطة واحدة.</p>';
  $("productsTable").querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>editProduct(b.dataset.edit));
  $("productsTable").querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>removeProduct(b.dataset.delete));
}

function renderCategories(){
  const cats=categories.length?categories:initialCategories.map((c,i)=>({id:"local"+i,name:c.ar,nameEn:c.en,order:i,visible:true}));
  $("categoriesTable").innerHTML=`<div class="table-wrap"><table><thead><tr><th>اسم القسم (عربي)</th><th>الاسم (إنجليزي)</th><th>الترتيب</th><th>إجراءات</th></tr></thead><tbody>${cats.sort((a,b)=>(a.order||0)-(b.order||0)).map(c=>`<tr><td>${esc(c.name)}</td><td>${esc(c.nameEn||"")}</td><td>${c.order||0}</td><td>${String(c.id).startsWith("local")?"<small>افتراضي</small>":`<button class="small-btn" data-cat-edit="${c.id}">تعديل</button><button class="small-btn danger" data-cat-del="${c.id}">حذف</button>`}</td></tr>`).join("")}</tbody></table></div>`;
  $("categoriesTable").querySelectorAll("[data-cat-edit]").forEach(b=>b.onclick=()=>{
    const c=categories.find(x=>x.id===b.dataset.catEdit);
    const name=prompt("اسم القسم بالعربي",c.name);
    const nameEn=prompt("اسم القسم بالإنجليزي",c.nameEn||"");
    if(name)updateDoc(rid("categories",c.id),{name,nameEn:nameEn||""}).then(refresh);
  });
  $("categoriesTable").querySelectorAll("[data-cat-del]").forEach(b=>b.onclick=()=>{if(confirm("حذف القسم؟"))deleteDoc(rid("categories",b.dataset.catDel)).then(refresh)});
}

function renderReviews(){
  $("reviewsTable").innerHTML=reviews.length?reviews.map(r=>`<div class="panel"><b>${esc(r.name)}</b> — ${"★".repeat(r.rating||5)}<p>${esc(r.text)}</p><small>${r.status||"pending"}</small><div style="margin-top:8px"><button class="small-btn" data-approve="${r.id}">موافقة ونشر</button><button class="small-btn danger" data-review-del="${r.id}">حذف</button></div></div>`).join(""):"لا توجد تقييمات حاليًا";
  $("reviewsTable").querySelectorAll("[data-approve]").forEach(b=>b.onclick=()=>updateDoc(rid("reviews",b.dataset.approve),{status:"approved"}).then(refresh));
  $("reviewsTable").querySelectorAll("[data-review-del]").forEach(b=>b.onclick=()=>deleteDoc(rid("reviews",b.dataset.reviewDel)).then(refresh));
}

function fillCats(){
  const cats=categories.length?categories:initialCategories.map(c=>({name:c.ar}));
  $("pCategory").innerHTML=cats.map(c=>`<option>${esc(c.name)}</option>`).join("");
}

function openEditor(p=null){
  fillCats();
  $("editTitle").textContent=p?"تعديل صنف":"إضافة صنف";
  $("editId").value=p?.id||"";
  $("pName").value=p?.name||"";
  $("pNameEn").value=p?.nameEn||"";
  $("pCategory").value=p?.category||(categories[0]?.name||initialCategories[0].ar);
  $("pDescription").value=p?.description||"";
  $("pDescriptionEn").value=p?.descriptionEn||"";
  $("pPrice").value=p?.price??"";
  $("pImage").value=p?.image||"";
  $("pFile").value="";
  $("pAvailable").checked=p?.available!==false;
  $("pPublished").checked=p?.published!==false;
  $("pFeatured").checked=!!p?.featured;
  $("pOptions").value=(p?.options||[]).map(o=>`${o.name} | ${o.nameEn||o.name} | ${o.price}`).join("\n");
  $("editModal").classList.add("show");
}
function editProduct(id){openEditor(products.find(p=>p.id===id))}
$("addProduct").onclick=()=>openEditor();
$("closeEdit").onclick=()=>$("editModal").classList.remove("show");

$("saveProduct").onclick=async()=>{
  try{
    let image=$("pImage").value.trim();
    let imageUrl=undefined;
    const file=$("pFile").files[0];
    if(file){
      const path=`restaurants/${RESTAURANT_ID}/products/${Date.now()}-${file.name}`;
      const snap=await uploadBytes(ref(storage,path),file);
      imageUrl=await getDownloadURL(snap.ref);
      image="";
    }
    const options=$("pOptions").value.split("\n").map(s=>s.split("|")).filter(a=>a.length>=2&&a[0].trim()).map(a=>{
      if(a.length>=3)return {name:a[0].trim(),nameEn:a[1].trim(),price:Number(a[2])};
      return {name:a[0].trim(),nameEn:a[0].trim(),price:Number(a[1])};
    });
    const data={
      name:$("pName").value.trim(),
      nameEn:$("pNameEn").value.trim(),
      category:$("pCategory").value,
      description:$("pDescription").value.trim(),
      descriptionEn:$("pDescriptionEn").value.trim(),
      price:$("pPrice").value===""?null:Number($("pPrice").value),
      image,
      imageUrl:typeof imageUrl!=="undefined"?imageUrl:"",
      options,
      available:$("pAvailable").checked,
      published:$("pPublished").checked,
      featured:$("pFeatured").checked,
      updatedAt:serverTimestamp()
    };
    if(!data.name)throw Error("اكتب اسم الصنف");
    const id=$("editId").value;
    if(id){
      if(!data.imageUrl)data.imageUrl=products.find(p=>p.id===id)?.imageUrl||"";
      await updateDoc(rid("products",id),data);
    }else{
      await addDoc(sub("products"),{...data,createdAt:serverTimestamp()});
    }
    $("editModal").classList.remove("show");
    await refresh();
    toast("تم حفظ الصنف بنجاح");
  }catch(e){toast(e.message||"حصل خطأ أثناء الحفظ")}
};

$("seedAllBtn").onclick=async()=>{
  if(!confirm("سيتم استيراد جميع الأقسام الـ 14 والـ 167 صنف إلى قاعدة البيانات للتحكم الكامل بها من الداشبورد. هل تريد المتابعة؟"))return;
  toast("جاري استيراد البيانات...");
  if(!categories.length){
    for(let i=0;i<initialCategories.length;i++){
      const c=initialCategories[i];
      await addDoc(sub("categories"),{name:c.ar,nameEn:c.en,icon:c.icon,img:c.img,visible:true,order:i});
    }
  }
  for(const p of initialProducts){
    if(!products.some(ex=>ex.name===p.name)){
      await addDoc(sub("products"),{...p,published:true,available:true,createdAt:serverTimestamp()});
    }
  }
  await refresh();
  toast("تم استيراد المنيو بالكامل بنجاح!");
};

async function removeProduct(id){if(confirm("متأكد من حذف الصنف؟")){await deleteDoc(rid("products",id));await refresh();toast("تم الحذف")}}
$("productFilter").oninput=renderProducts;

$("addCategory").onclick=async()=>{
  const name=prompt("اسم القسم الجديد (عربي)");
  if(!name?.trim())return;
  const nameEn=prompt("اسم القسم بالإنجليزي")||name.trim();
  await addDoc(sub("categories"),{name:name.trim(),nameEn:nameEn.trim(),visible:true,order:categories.length});
  await refresh();toast("تمت إضافة القسم");
};

function loadSettings(s){
  $("orderWhatsapp").value=s.orderWhatsapp||"01124349186";
  $("address").value=s.address||"";
  $("hours").value=s.hours||"";
  $("tableCount").value=s.tableCount||20;
  $("logoUrl").value=s.logoUrl||"";
  $("offersEnabled").checked=s.offersEnabled!==false;
  $("deliveryEnabled").checked=s.deliveryEnabled!==false;
  $("pickupEnabled").checked=s.pickupEnabled!==false;
  $("dineinEnabled").checked=s.dineinEnabled!==false;
  zones=(s.deliveryZones&&s.deliveryZones.length)?s.deliveryZones:JSON.parse(JSON.stringify(defaultDeliveryZones));
  renderZones();
}

function renderZones(){
  $("zonesEditor").innerHTML=zones.map((z,i)=>`<div class="zone-row"><input data-zone-name="${i}" value="${esc(z.name)}" placeholder="اسم المنطقة"><input data-zone-fee="${i}" type="number" value="${Number(z.fee||0)}" placeholder="السعر"><label><input data-zone-enabled="${i}" type="checkbox" ${z.enabled!==false?"checked":""}> مفعلة</label><button class="small-btn danger" data-zone-del="${i}">×</button></div>`).join("");
  $("zonesEditor").querySelectorAll("[data-zone-del]").forEach(b=>b.onclick=()=>{zones.splice(+b.dataset.zoneDel,1);renderZones()});
}
$("addZone").onclick=()=>{zones.push({name:"",fee:0,enabled:true});renderZones()};

$("saveSettings").onclick=async()=>{
  const z=[];
  zones.forEach((x,i)=>z.push({
    name:$(`[data-zone-name="${i}"]`).value.trim(),
    nameEn:x.nameEn||"",
    fee:Number($(`[data-zone-fee="${i}"]`).value||0),
    enabled:$(`[data-zone-enabled="${i}"]`).checked
  }));
  await setDoc(rid("settings","main"),{
    orderWhatsapp:$("orderWhatsapp").value.trim()||"01124349186",
    address:$("address").value.trim(),
    hours:$("hours").value.trim(),
    tableCount:Number($("tableCount").value||20),
    logoUrl:$("logoUrl").value.trim(),
    offersEnabled:$("offersEnabled").checked,
    deliveryEnabled:$("deliveryEnabled").checked,
    pickupEnabled:$("pickupEnabled").checked,
    dineinEnabled:$("dineinEnabled").checked,
    deliveryZones:z,
    updatedAt:serverTimestamp()
  },{merge:true});
  toast("تم حفظ الإعدادات وتحديث المنيو");
};

document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{
  document.querySelectorAll("[data-tab]").forEach(x=>x.classList.toggle("active",x===b));
  document.querySelectorAll(".tab-panel").forEach(x=>x.classList.add("hidden"));
  $("tab-"+b.dataset.tab).classList.remove("hidden");
});
