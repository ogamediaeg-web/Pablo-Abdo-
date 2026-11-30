// البيانات المبدئية التي وصلت من صاحب المطعم. الصور تُكتب باسم الملف مباشرة بجوار ملفات الموقع.
export const initialCategories = [
  "السلطات","المقبلات","البطاطس المقلية","الشرقيون","المكسيكي",
  "اللحم / البرجر / الهوت دوج","الفطير الحادق","الفطير الحلو","الفرخة",
  "وجبة الأطفال","المأكولات البحرية","الحلويات والمشروبات","الشاورما","سيامي"
];
export const initialProducts = [
 {name:"سلطة سيزر بالدجاج",category:"السلطات",description:"دجاج مشوي، خس، خبز محمص، صلصة سيزر، جبنة بارميزان",price:199,image:"Chicken-Caesar-Salad.jpg"},
 {name:"سلطة بابلو",category:"السلطات",description:"دجاج مشوي، شرائح تورتيلا، بيكو دي جالو، جبنة مشكلة، فاصوليا حمراء، ذرة حلوة، جزر مبشور، ملفوف أحمر، صلصة رانش تشيميتشوري",price:210,image:"Pablo-Salad.jpg"},
 {name:"معكرونة بالجبنة",category:"المقبلات",description:"صلصة الجبنة",price:99,image:"Mac.jpg"},
 {name:"برجر ماك أند تشيز",category:"المقبلات",description:"ماك أند تشيز، برجر سماش، شريحة جبن، صلصة بابلو",price:145,image:"New-Items5-Small.jpg"},
 {name:"قطع دجاج بوب كورن",category:"المقبلات",description:"اختيار الصوص: سريراتشا بالعسل، بافلو، جبن، مايونيز حارة، حلوة وحامضة، ترياكي أو باربكيو",price:135,image:"CHICKEN-POPCORN.jpg"},
 {name:"برجر بابلو",category:"اللحم / البرجر / الهوت دوج",description:"صلصة بابلو، مخلل، بصل، خس، طماطم، جبن",price:null,image:"Pablo-burger-Small.jpg",imageAlt:"Pablo-Small.jpg"},
 {name:"برجر DDR",category:"اللحم / البرجر / الهوت دوج",description:"S Single / D Double / T Triple / فطيرة 200 جم",price:125,prices:{S:125,D:220,T:275,"200g":199},image:"DDR-2-Small.jpg",imageAlt:"New-Items6-Small-1.jpg"},
 {name:"برجر مدخن",category:"اللحم / البرجر / الهوت دوج",description:"S Single / D Double / فطيرة 200 جم",price:175,prices:{S:175,D:235,"200g":220},image:"Smoked-bacon-bbq-Small.jpg",imageAlt:"Smoked-Bacon-BBQ.jpg"},
 {name:"برجر فطر",category:"اللحم / البرجر / الهوت دوج",description:"S Single / D Double / فطيرة 200 جم",price:154,prices:{S:154,D:239,"200g":219},image:"Gravy-mushroom-Small.jpg",imageAlt:"Gravy-Small.jpg"},
 {name:"برجر دونات",category:"اللحم / البرجر / الهوت دوج",description:"",price:199,prices:{S:199,D:259},image:"Pablo_Coco-10.jpg",imageAlt:"Pablo_Coco-11-1.jpg"},
 {name:"GTA",category:"اللحم / البرجر / الهوت دوج",description:"",price:199,image:"GTA-Small.jpg"},
 {name:"فيلي ستيك",category:"اللحم / البرجر / الهوت دوج",description:"",price:255,image:"Philly-Steak-Sandwich.jpg"},
 {name:"هوت دوج كلاسيكي",category:"اللحم / البرجر / الهوت دوج",description:"",price:99,image:"Classic-NY.jpg"},
 {name:"هوت دوج مكسيكي",category:"اللحم / البرجر / الهوت دوج",description:"",price:125,image:"Mexican-Hotdog.jpg"},
 {name:"هوت دوج بريسكت",category:"اللحم / البرجر / الهوت دوج",description:"",price:165,image:"Brisket-Hotdog.jpg"},
 {name:"برجر كيدز",category:"وجبة الأطفال",description:"",price:179,image:"Burger-Kids.jpg"},
 {name:"دجاج مقرمش للأطفال",category:"وجبة الأطفال",description:"",price:170,image:"Chicken-Kids.jpg"},
 {name:"وجبة ستريبس للأطفال",category:"وجبة الأطفال",description:"",price:179,image:"Strips-Kids.jpg"},
 {name:"لفائف البطاطس المقلية",category:"سيامي",description:"",price:59,image:""},
 {name:"شاورما فتاح",category:"سيامي",description:"",price:75,image:""},
 {name:"بيني أرابياتا",category:"سيامي",description:"",price:59,image:""},
 {name:"مهرجان الخضار",category:"سيامي",description:"",price:125,image:""},
 {name:"بطاطا مقلية وساندويتش شاورما",category:"سيامي",description:"",price:65,image:""},
 {name:"قطع الموزاريلا",category:"سيامي",description:"",price:95,image:""}
];