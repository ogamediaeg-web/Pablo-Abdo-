// بيانات المنيو الكاملة لمطعم بابلو & عبده — Oga NeXxt
export const initialCategories = [
  "السلطات",
  "المقبلات",
  "البطاطس المقلية",
  "الشرقيون",
  "المكسيكي",
  "اللحم / البرجر / الهوت دوج",
  "الفطير الحادق",
  "الفطير الحلو",
  "الفرخة",
  "وجبة الأطفال",
  "المأكولات البحرية",
  "الحلويات والمشروبات",
  "الشاورما",
  "سيامي"
];

export const initialProducts = [
  {
    "name": "سلطة سيزر بالدجاج",
    "category": "السلطات",
    "description": "دجاج مشوي، خس، خبز محمص، صلصة سيزر، جبنة بارميزان",
    "price": 199,
    "image": "Chicken-Caesar-Salad.jpg"
  },
  {
    "name": "سلطة بابلو",
    "category": "السلطات",
    "description": "دجاج مشوي، شرائح تورتيلا، بيكو دي جالو، جبنة مشكلة، فاصوليا حمراء، ذرة حلوة، جزر مبشور، ملفوف أحمر، صلصة رانش تشيميتشوري",
    "price": 210,
    "image": "Pablo-Salad.jpg",
    "featured": true
  },
  {
    "name": "معكرونة بالجبنة",
    "category": "المقبلات",
    "description": "معكرونة غنية بصلصة الجبنة الكريمية",
    "price": 99,
    "image": "Mac.jpg"
  },
  {
    "name": "برجر ماك أند تشيز",
    "category": "المقبلات",
    "description": "ماك أند تشيز، برجر سماش، شريحة جبن، صلصة بابلو",
    "price": 145,
    "image": "New-Items5-Small.jpg"
  },
  {
    "name": "قطع دجاج بوب كورن",
    "category": "المقبلات",
    "description": "اختيارك من الصلصة: سريراتشا بالعسل، بافلو، الجبن، المايونيز الحارة، حلوة وحامضة، ترياكي، باربيكيو",
    "price": 135,
    "image": "CHICKEN-POPCORN.jpg"
  },
  {
    "name": "معكرونة بالجبنة مقلية",
    "category": "المقبلات",
    "description": "كرات معكرونة بالجبنة مقلية مقرمشة مع صلصة مارينارا",
    "price": 89,
    "image": "Fried-Mac-And-Cheese.jpg"
  },
  {
    "name": "فلفل هالبينو",
    "category": "المقبلات",
    "description": "فلفل هالبينو مقرمش محشو بالجبنة مع صلصة رانش",
    "price": 89,
    "image": "Jalapeno-Poppers.jpg"
  },
  {
    "name": "مومبار بوبس",
    "category": "المقبلات",
    "description": "مومبار بوبس مقرمش مع صلصة كوكتيل حارة",
    "price": 89,
    "image": "Mombar-Pops.jpg"
  },
  {
    "name": "قطع موزاريلا",
    "category": "المقبلات",
    "description": "أصابع وقطع جبنة موزاريلا مقرمشة مع صلصة مارينارا",
    "price": 110,
    "image": "Mozzarella-Bites.jpg"
  },
  {
    "name": "رقائق التورتيلا مع السالسا والجبن",
    "category": "المقبلات",
    "description": "رقائق التورتيلا المقرمشة مع صلصة السالسا المكسيكية وصلصة الجبن",
    "price": 99,
    "image": "Chips-Salsa.jpg"
  },
  {
    "name": "بطاطس مقلية عادية",
    "category": "البطاطس المقلية",
    "description": "بطاطس مقلية ذهبية مقرمشة",
    "price": 55,
    "image": "Fries.jpg",
    "options": [
      {
        "name": "حجم R",
        "price": 55
      },
      {
        "name": "حجم L",
        "price": 75
      }
    ]
  },
  {
    "name": "بطاطس مقلية بالجبنة",
    "category": "البطاطس المقلية",
    "description": "بطاطس مقلية مغطاة بصلصة الجبنة الذائبة",
    "price": 89,
    "image": "Cheese.jpg",
    "options": [
      {
        "name": "حجم R",
        "price": 89
      },
      {
        "name": "حجم L",
        "price": 149
      }
    ]
  },
  {
    "name": "بطاطس دجاج بافلو",
    "category": "البطاطس المقلية",
    "description": "بطاطس مقلية، قطع دجاج بافلو، صلصة الجبن، صلصة الرانش",
    "price": 169,
    "image": "Buffalo.jpg",
    "options": [
      {
        "name": "حجم R (85 جم دجاج)",
        "price": 169
      },
      {
        "name": "حجم L (170 جم دجاج)",
        "price": 279
      }
    ]
  },
  {
    "name": "بطاطس دجاج ديناميت",
    "category": "البطاطس المقلية",
    "description": "بطاطس ألوميت، دجاج بوب كورن، شيتوس حار، صلصة ديناميت، صلصة رانش",
    "price": 165,
    "image": "Dynamite-Chicken.jpg",
    "options": [
      {
        "name": "حجم R (85 جم دجاج)",
        "price": 165
      },
      {
        "name": "حجم L (170 جم دجاج)",
        "price": 275
      }
    ]
  },
  {
    "name": "بطاطس أنيمال فرايز",
    "category": "البطاطس المقلية",
    "description": "بطاطس مقلية، بصل مكرمل، صلصة بابلو الخاصة",
    "price": 79,
    "image": "Animal.jpg",
    "options": [
      {
        "name": "حجم R",
        "price": 79
      },
      {
        "name": "حجم L",
        "price": 135
      }
    ]
  },
  {
    "name": "بطاطس مقلية بالجبنة والفلفل الحار",
    "category": "البطاطس المقلية",
    "description": "لحم بقري كون كارني بالفلفل الحار، صلصة الجبن، هالبينو، صلصة رانش",
    "price": 165,
    "image": "Chili-Cheese.jpg",
    "options": [
      {
        "name": "حجم R",
        "price": 165
      },
      {
        "name": "حجم L",
        "price": 275
      }
    ]
  },
  {
    "name": "بطاطس مكسيكية مقلية",
    "category": "البطاطس المقلية",
    "description": "لحم بريسكت، بيكو دي جالو، كريمة حامضة، صلصة، صلصة جبن، صلصة تشيميتشوري، جواكامولي",
    "price": 159,
    "image": "Mexican.jpg",
    "options": [
      {
        "name": "حجم R",
        "price": 159
      },
      {
        "name": "حجم L",
        "price": 245
      }
    ]
  },
  {
    "name": "وجبة إكسبلود 1",
    "category": "البطاطس المقلية",
    "description": "بطاطس مقلية، معكرونة بالجبنة، شرائح دجاج، شيتوس حار",
    "price": 189,
    "image": "New-Items10.jpg",
    "featured": true
  },
  {
    "name": "شيش طاووق (طبق)",
    "category": "الشرقيون",
    "description": "شيش طاووق دجاج مشوي، أرز بالأعشاب، مخلل، صلصة ثوم",
    "price": 229,
    "image": "shish-tawook-dish-Small.jpg"
  },
  {
    "name": "نصف دجاجة مشوية منزوعة العظم",
    "category": "الشرقيون",
    "description": "نصف دجاجة مشوية منزوعة العظم، أرز بالأعشاب، مخلل، صلصة ثوم",
    "price": 285,
    "image": "Grilled-Boneless-Chicken.jpg"
  },
  {
    "name": "كفتة مشوية (طبق)",
    "category": "الشرقيون",
    "description": "كفتة مشوية على الفحم، أرز بالأعشاب، مخلل، صوص طحينة",
    "price": 199,
    "image": "Grilled-Kofta-1.jpg"
  },
  {
    "name": "حواوشي عبدو",
    "category": "الشرقيون",
    "description": "حواوشي بلدي مشوي على الفحم أو على الجريل",
    "price": 125,
    "image": "Hawawshi-3.jpg",
    "options": [
      {
        "name": "مشوي على الفحم",
        "price": 125
      },
      {
        "name": "على سطح مستو (جريل)",
        "price": 125
      }
    ]
  },
  {
    "name": "خبز حواوشي ناشفيل",
    "category": "الشرقيون",
    "description": "لحم حواوشي متبل، طحينة، زيت ناشفيل الحار",
    "price": 149,
    "image": "Pablo_Coco-9.jpg"
  },
  {
    "name": "ساندوتش شيش طاووق",
    "category": "الشرقيون",
    "description": "شيش طاووق دجاج، مخلل خيار، صلصة ثوم، خبز صغير",
    "price": 110,
    "image": "Shish-Tawook.jpg"
  },
  {
    "name": "كفتة مشوية على الفحم (ساندوتش)",
    "category": "الشرقيون",
    "description": "كفتة مشوية على الفحم، صوص طحينة، خبز بيتي بان",
    "price": 110,
    "image": "Kofta.jpg"
  },
  {
    "name": "سجق شرقي",
    "category": "الشرقيون",
    "description": "سجق شرقي، طماطم، بصل، خردل، خبز صغير",
    "price": 75,
    "image": "Oriental-Sojok.jpg"
  },
  {
    "name": "كبد إسكندراني",
    "category": "الشرقيون",
    "description": "كبدة إسكندراني، فلفل أخضر حار، فلفل أخضر حلو، صلصة طحينة، خبز صغير",
    "price": 79,
    "image": "Alexandrian-Liver.jpg"
  },
  {
    "name": "سكالانس",
    "category": "الشرقيون",
    "description": "حلاوة طحينية، عسل نحل، قشطة بلدي، خبز بيتي بان",
    "price": 55,
    "image": "Skalans.jpg"
  },
  {
    "name": "بوريتو دجاج مكسيكي",
    "category": "المكسيكي",
    "description": "أرز مكسيكي، بصل، فاصوليا حمراء، فلفل رومي، بيكو دي جالو، ذرة حلوة، صلصة رانش، دجاج، جبنة مشكلة، خس، شيتوس، وصلصة ديناميت للنكهة الحارة",
    "price": 235,
    "image": "Mombar-Pops-Small.jpg",
    "options": [
      {
        "name": "إبداعي (عادي)",
        "price": 235
      },
      {
        "name": "حار (ديناميت)",
        "price": 235
      }
    ]
  },
  {
    "name": "بوريتو لحم بقري مكسيكي",
    "category": "المكسيكي",
    "description": "أرز مكسيكي، بصل، فاصوليا حمراء، فلفل رومي، بيكو دي جالو، صلصة طماطم، ذرة حلوة، جبنة مشكلة، لحم بقري، خس، شيتوس، وصلصة ديناميت للنكهة الحارة",
    "price": 239,
    "image": "New-Items11-Small.jpg",
    "options": [
      {
        "name": "إبداعي (عادي)",
        "price": 239
      },
      {
        "name": "حار (ديناميت)",
        "price": 239
      }
    ]
  },
  {
    "name": "ناتشوز محشوة",
    "category": "المكسيكي",
    "description": "تورتيلا ذرة، لحم بقري تشيلي كون كارني، هالبينو، خس، بيكو دي جالو، جواكامولي، كريمة حامضة، صلصة جبن",
    "price": 275,
    "image": "Loaded-Nachos.jpg"
  },
  {
    "name": "رقائق التورتيلا مع صلصة السالسا والجبن",
    "category": "المكسيكي",
    "description": "رقائق التورتيلا مع صلصة السالسا المكسيكية وصلصة الجبن",
    "price": 99,
    "image": "Chips-Salsa.jpg"
  },
  {
    "name": "تورتيلا كاساديا دجاج",
    "category": "المكسيكي",
    "description": "دقيق تورتيلا كاساديا، جبنة ميكس، بيكو دي جالو، صلصة دجاج مكسيكية",
    "price": 245,
    "image": "Quesadilla.jpg"
  },
  {
    "name": "تاكو بريسكيت دي جالو",
    "category": "المكسيكي",
    "description": "2 تاكو طري، لحم بريسكت، خس، بيكو دي جالو، صلصة الجبن، صلصة تشيميتشوري",
    "price": 185,
    "image": "Taco1.jpg"
  },
  {
    "name": "تاكو شرائح دجاج",
    "category": "المكسيكي",
    "description": "2 تاكو طري، شرائح دجاج، خس، بيكو دي جالو، صوص إل بوليتو، صوص جبنة",
    "price": 149,
    "image": "Taco2.jpg"
  },
  {
    "name": "برجر بابلو",
    "category": "اللحم / البرجر / الهوت دوج",
    "description": "صلصة بابلو، خيار مخلل، شريحة بصل، خس، طماطم، شريحة جبن (متاح وجبة مجمعة +70 ج)",
    "price": 125,
    "image": "Pablo-burger-Small.jpg",
    "imageAlt": "Pablo-Small.jpg",
    "featured": true,
    "options": [
      {
        "name": "سماش برجر S",
        "price": 125
      },
      {
        "name": "سماش برجر D",
        "price": 220
      },
      {
        "name": "سماش برجر T",
        "price": 275
      },
      {
        "name": "فطيرة عادية 200 جم",
        "price": 199
      },
      {
        "name": "سماش S + وجبة مجمعة",
        "price": 195
      },
      {
        "name": "سماش D + وجبة مجمعة",
        "price": 290
      },
      {
        "name": "سماش T + وجبة مجمعة",
        "price": 345
      },
      {
        "name": "200 جم + وجبة مجمعة",
        "price": 269
      }
    ]
  },
  {
    "name": "برجر لحم بقري مقدد DDR",
    "category": "اللحم / البرجر / الهوت دوج",
    "description": "لحم بقري مقدد من DDR، دوريتوس، خيار مخلل، صلصة ديناميت، صلصة رانش، شريحة جبن (متاح وجبة مجمعة +70 ج)",
    "price": 175,
    "image": "DDR-2-Small.jpg",
    "imageAlt": "New-Items6-Small-1.jpg",
    "options": [
      {
        "name": "سماش برجر S",
        "price": 175
      },
      {
        "name": "سماش برجر D",
        "price": 235
      },
      {
        "name": "فطيرة عادية 200 جم",
        "price": 220
      },
      {
        "name": "سماش S + وجبة مجمعة",
        "price": 245
      },
      {
        "name": "سماش D + وجبة مجمعة",
        "price": 305
      },
      {
        "name": "200 جم + وجبة مجمعة",
        "price": 290
      }
    ]
  },
  {
    "name": "برجر لحم مقدد مدخن",
    "category": "اللحم / البرجر / الهوت دوج",
    "description": "لحم مقدد مدخن، بصل مقلي، خيار مخلل، خس، شريحة جبن، صلصة باربيكيو مدخنة، صلصة أيولي بالثوم (متاح وجبة مجمعة +70 ج)",
    "price": 155,
    "image": "Smoked-bacon-bbq-Small.jpg",
    "imageAlt": "Smoked-Bacon-BBQ.jpg",
    "options": [
      {
        "name": "سماش برجر S",
        "price": 155
      },
      {
        "name": "سماش برجر D",
        "price": 225
      },
      {
        "name": "فطيرة عادية 200 جم",
        "price": 225
      },
      {
        "name": "سماش S + وجبة مجمعة",
        "price": 225
      },
      {
        "name": "سماش D + وجبة مجمعة",
        "price": 295
      },
      {
        "name": "200 جم + وجبة مجمعة",
        "price": 295
      }
    ]
  },
  {
    "name": "برجر فطر سوتيه",
    "category": "اللحم / البرجر / الهوت دوج",
    "description": "فطر سوتيه مع مرق اللحم، خيار مخلل، بصل، شريحة جبن، صلصة جبن مع مرق اللحم (متاح وجبة مجمعة +70 ج)",
    "price": 154,
    "image": "Gravy-mushroom-Small.jpg",
    "imageAlt": "Gravy-Small.jpg",
    "options": [
      {
        "name": "سماش برجر S",
        "price": 154
      },
      {
        "name": "سماش برجر D",
        "price": 239
      },
      {
        "name": "فطيرة عادية 200 جم",
        "price": 219
      },
      {
        "name": "سماش S + وجبة مجمعة",
        "price": 224
      },
      {
        "name": "سماش D + وجبة مجمعة",
        "price": 309
      },
      {
        "name": "200 جم + وجبة مجمعة",
        "price": 289
      }
    ]
  },
  {
    "name": "برجر بابلو دونات (جديد!)",
    "category": "اللحم / البرجر / الهوت دوج",
    "description": "منتج جديد! خبز دونات، قطعة برجر سماش، شريحة جبن، طماطم، خس، مخلل، صلصة بابلو (متاح وجبة مجمعة +70 ج)",
    "price": 199,
    "image": "Pablo_Coco-10.jpg",
    "imageAlt": "Pablo_Coco-11-1.jpg",
    "featured": true,
    "options": [
      {
        "name": "سماش برجر S",
        "price": 199
      },
      {
        "name": "سماش برجر D",
        "price": 259
      },
      {
        "name": "سماش S + وجبة مجمعة",
        "price": 269
      },
      {
        "name": "سماش D + وجبة مجمعة",
        "price": 329
      }
    ]
  },
  {
    "name": "برجر محشو على طريقة GTA",
    "category": "اللحم / البرجر / الهوت دوج",
    "description": "برجر محشو على طريقة جي تي أي، صلصة إل بوليتو، خس، طماطم، خبز بريوش",
    "price": 199,
    "image": "GTA-Small.jpg",
    "options": [
      {
        "name": "ساندوتش فقط",
        "price": 199
      },
      {
        "name": "وجبة مجمعة (+70 ج)",
        "price": 269
      }
    ]
  },
  {
    "name": "ساندوتش فيلي ستيك",
    "category": "اللحم / البرجر / الهوت دوج",
    "description": "شريحة لحم ريب آي، مشروم، بصل، صلصة مايونيز بالخردل وصلصة الجبن",
    "price": 255,
    "image": "Philly-Steak-Sandwich.jpg",
    "options": [
      {
        "name": "ساندوتش فقط",
        "price": 255
      },
      {
        "name": "وجبة مجمعة (+70 ج)",
        "price": 325
      }
    ]
  },
  {
    "name": "هوت دوغ نيويورك الكلاسيكي",
    "category": "اللحم / البرجر / الهوت دوج",
    "description": "هوت دوغ نيويورك، بصل مقطع، كاتشب، خردل، مايونيز",
    "price": 99,
    "image": "Classic-NY.jpg",
    "options": [
      {
        "name": "ساندوتش فقط",
        "price": 99
      },
      {
        "name": "وجبة مجمعة (+70 ج)",
        "price": 169
      }
    ]
  },
  {
    "name": "هوت دوغ مكسيكي",
    "category": "اللحم / البرجر / الهوت دوج",
    "description": "هوت دوغ مقطع، فلفل رومي مشكل، شريحة بصل، زيتون أسود، جبنة موزاريلا، صلصة بافلو",
    "price": 125,
    "image": "Mexican-Hotdog.jpg",
    "options": [
      {
        "name": "ساندوتش فقط",
        "price": 125
      },
      {
        "name": "وجبة مجمعة (+70 ج)",
        "price": 195
      }
    ]
  },
  {
    "name": "هوت دوغ بريسكت",
    "category": "اللحم / البرجر / الهوت دوج",
    "description": "هوت دوغ، لحم بريسكت مبشور، مخلل، بصل مكعبات، صلصة باربيكيو بالعسل، صلصة جبن",
    "price": 165,
    "image": "Brisket-Hotdog.jpg",
    "options": [
      {
        "name": "ساندوتش فقط",
        "price": 165
      },
      {
        "name": "وجبة مجمعة (+70 ج)",
        "price": 235
      }
    ]
  },
  {
    "name": "فطير خضراوات",
    "category": "الفطير الحادق",
    "description": "فلفل أخضر، طماطم، زيتون، جبنة رومي",
    "price": 79,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "price": 150
      },
      {
        "name": "لفافة",
        "price": 79
      }
    ]
  },
  {
    "name": "فطير سوجوك كيري",
    "category": "الفطير الحادق",
    "description": "سجق، فلفل أخضر، طماطم، زيتون، جبنة رومي، جبنة موزاريلا، جبنة شيدر حمراء، جبنة كيري",
    "price": 169,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "price": 325
      },
      {
        "name": "لفافة",
        "price": 169
      }
    ]
  },
  {
    "name": "فطير سجق",
    "category": "الفطير الحادق",
    "description": "سجق، فلفل أخضر، طماطم، زيتون، جبنة رومي، جبنة موزاريلا، جبنة شيدر حمراء",
    "price": 160,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "price": 299
      },
      {
        "name": "لفافة",
        "price": 160
      }
    ]
  },
  {
    "name": "فطير مزيج من الجبن",
    "category": "الفطير الحادق",
    "description": "جبن كيري، جبن شيدر، جبن موزاريلا، جبن رومي، فلفل رومي مشكل، طماطم، زيتون",
    "price": 149,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "price": 289
      },
      {
        "name": "لفافة",
        "price": 149
      }
    ]
  },
  {
    "name": "فطير بسطرمة كيري",
    "category": "الفطير الحادق",
    "description": "بسطرمة، طماطم، فلفل أخضر، جبنة كيري، جبنة موتزاريلا، جبنة شيدر حمراء",
    "price": 199,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "price": 375
      },
      {
        "name": "لفافة",
        "price": 199
      }
    ]
  },
  {
    "name": "فطير دجاج باسترامي كيري",
    "category": "الفطير الحادق",
    "description": "دجاج مشوي، باسترامي كيري بالجبنة، جبنة مشكلة، طماطم، فلفل أخضر",
    "price": 215,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "price": 370
      },
      {
        "name": "لفافة",
        "price": 215
      }
    ]
  },
  {
    "name": "فطير دجاج بافلو رانش",
    "category": "الفطير الحادق",
    "description": "دجاج مشوي، طماطم، فلفل أخضر، جبنة رومي، جبنة موزاريلا، جبنة شيدر حمراء، صلصة بافلو، صلصة رانش",
    "price": 385,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "price": 385
      }
    ]
  },
  {
    "name": "فطير دجاج ديناميت",
    "category": "الفطير الحادق",
    "description": "دجاج مقلي مقرمش، شيتوس حار، هالبينو، جبنة رومي، جبنة موزاريلا، جبنة شيدر حمراء، صلصة كوكتيل حارة",
    "price": 360,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "price": 360
      }
    ]
  },
  {
    "name": "فطير روبيان",
    "category": "الفطير الحادق",
    "description": "روبيان، كاليماري، أصابع سلطعون، فلفل أخضر، جبنة رومي، جبنة موزاريلا، جبنة شيدر حمراء",
    "price": 225,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "price": 375
      },
      {
        "name": "لفافة",
        "price": 225
      }
    ]
  },
  {
    "name": "فطير روبيان رانش بالمأكولات البحرية",
    "category": "الفطير الحادق",
    "description": "روبيان، كاليماري، أصابع السلطعون، فلفل أخضر، جبنة رومي، جبنة موزاريلا، جبنة شيدر حمراء، صلصة رانش",
    "price": 225,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "price": 375
      },
      {
        "name": "لفافة",
        "price": 225
      }
    ]
  },
  {
    "name": "فطير تونة",
    "category": "الفطير الحادق",
    "description": "تونة، بصل، فلفل أخضر، زيتون، طماطم، جبنة رومي، جبنة موزاريلا، جبنة شيدر حمراء",
    "price": 165,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "price": 299
      },
      {
        "name": "لفافة",
        "price": 165
      }
    ]
  },
  {
    "name": "فطير مزيج لحم بقري",
    "category": "الفطير الحادق",
    "description": "تشيلي كون كارني، لحم بقري، باسترامي، سجق، طماطم، زيتون، جبنة رومي، جبنة موزاريلا، جبنة شيدر حمراء",
    "price": 199,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "price": 380
      },
      {
        "name": "لفافة",
        "price": 199
      }
    ]
  },
  {
    "name": "فطير ناشفيل (جديد!)",
    "category": "الفطير الحادق",
    "description": "منتج جديد! دجاج مقلي، جبنة موزاريلا، جبنة شيدر، جبنة رومي، طماطم، هالبينو، زيت ناشفيل",
    "price": 349,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "price": 349
      }
    ]
  },
  {
    "name": "فطير كاسترد السكر",
    "category": "الفطير الحلو",
    "description": "فطير حلو بالكاسترد، حليب، سكر بودرة",
    "price": 120,
    "image": "SWEET-FETEER-.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "price": 120
      }
    ]
  },
  {
    "name": "فطير نوتيلا من مصنع الشوكولاتة",
    "category": "الفطير الحلو",
    "description": "نوتيلا، بسكويت كيندر، شوكولاتة بيضاء، كاسترد، مكسرات مشكلة",
    "price": 385,
    "image": "SWEET-FETEER-.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "price": 385
      }
    ]
  },
  {
    "name": "فطير كنافة بالفستق",
    "category": "الفطير الحلو",
    "description": "كنافة محمصة، فستق، نوتيلا، سكر بودرة، صلصة الشوكولاتة البيضاء",
    "price": 385,
    "image": "SWEET-FETEER-.jpg",
    "featured": true,
    "options": [
      {
        "name": "LADE (كبير)",
        "price": 385
      }
    ]
  },
  {
    "name": "فطير كريمة لوتس",
    "category": "الفطير الحلو",
    "description": "كريمة لوتس، كاسترد، بسكويت لوتس",
    "price": 385,
    "image": "SWEET-FETEER-.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "price": 385
      }
    ]
  },
  {
    "name": "فطير حلوى السكالانس",
    "category": "الفطير الحلو",
    "description": "حلاوة، كريمة القشدة، عسل",
    "price": 189,
    "image": "SWEET-FETEER-.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "price": 189
      }
    ]
  },
  {
    "name": "دجاج بابلو (عادي أو حار)",
    "category": "الفرخة",
    "description": "دجاج مقلي، مخلل، خس، طماطم، جبن، صلصة إل بوليتو (متاح وجبة مجمعة +70 ج)",
    "price": 199,
    "image": "Pablo-Chicken.jpg",
    "options": [
      {
        "name": "S (عادي)",
        "price": 199
      },
      {
        "name": "S (حار)",
        "price": 199
      },
      {
        "name": "D (عادي)",
        "price": 249
      },
      {
        "name": "D (حار)",
        "price": 249
      },
      {
        "name": "S + وجبة مجمعة",
        "price": 269
      },
      {
        "name": "D + وجبة مجمعة",
        "price": 319
      }
    ]
  },
  {
    "name": "دجاج بابلو بلو",
    "category": "الفرخة",
    "description": "دجاج كوردون بلو، خس، مخلل، طماطم، خردل بالعسل",
    "price": 175,
    "image": "New-Items7-Small.jpg",
    "options": [
      {
        "name": "ساندوتش فقط",
        "price": 175
      },
      {
        "name": "وجبة مجمعة (+70 ج)",
        "price": 245
      }
    ]
  },
  {
    "name": "دجاج بافلو",
    "category": "الفرخة",
    "description": "دجاج مقلي، مخلل، طماطم، شريحة جبن، صلصة بافلو، صلصة رانش أو صلصة الجبن الأزرق",
    "price": 210,
    "image": "Buffalo-Chicken.jpg",
    "options": [
      {
        "name": "S (رانش)",
        "price": 210
      },
      {
        "name": "S (جبن أزرق)",
        "price": 210
      },
      {
        "name": "D (رانش)",
        "price": 269
      },
      {
        "name": "D (جبن أزرق)",
        "price": 269
      },
      {
        "name": "S + وجبة مجمعة",
        "price": 280
      },
      {
        "name": "D + وجبة مجمعة",
        "price": 339
      }
    ]
  },
  {
    "name": "دجاج مقلي بالفطر مع مرق اللحم",
    "category": "الفرخة",
    "description": "فطر سوتيه، مخلل، شريحة جبن، صلصة الجبن مع مرق اللحم، صلصة إل بوليتو",
    "price": 220,
    "image": "Gravy-Mushroom-1.jpg",
    "options": [
      {
        "name": "S",
        "price": 220
      },
      {
        "name": "D",
        "price": 285
      },
      {
        "name": "S + وجبة مجمعة",
        "price": 290
      },
      {
        "name": "D + وجبة مجمعة",
        "price": 355
      }
    ]
  },
  {
    "name": "دجاج صلصة رانش",
    "category": "الفرخة",
    "description": "دجاج مقلي، صلصة رانش، مخلل، خس، ديك رومي مدخن، بطاطا مقلية، جبن",
    "price": 219,
    "image": "Ranch.jpg",
    "options": [
      {
        "name": "S",
        "price": 219
      },
      {
        "name": "D",
        "price": 289
      },
      {
        "name": "S + وجبة مجمعة",
        "price": 289
      },
      {
        "name": "D + وجبة مجمعة",
        "price": 359
      }
    ]
  },
  {
    "name": "دجاج مقلي بالجبنة",
    "category": "الفرخة",
    "description": "بطاطا مقلية، مخلل، خس، شريحة جبنة، صلصة بوليتو، صلصة الجبنة",
    "price": 215,
    "image": "Messy-Cheese.jpg",
    "options": [
      {
        "name": "S",
        "price": 215
      },
      {
        "name": "D",
        "price": 289
      },
      {
        "name": "S + وجبة مجمعة",
        "price": 285
      },
      {
        "name": "D + وجبة مجمعة",
        "price": 359
      }
    ]
  },
  {
    "name": "راب دجاج بابلو (عادي أو حار)",
    "category": "الفرخة",
    "description": "شرائح دجاج، ديك رومي مدخن، خس، مخلل خيار، صلصة بابلو، شريحة جبن (هالبينو وصلصة كومباك للنكهة الحارة)",
    "price": 165,
    "image": "Pablo-Chicken-Wrap.jpg",
    "options": [
      {
        "name": "إبداعي (عادي)",
        "price": 165
      },
      {
        "name": "حار (هالبينو وكومباك)",
        "price": 165
      },
      {
        "name": "وجبة مجمعة (+70 ج)",
        "price": 235
      }
    ]
  },
  {
    "name": "دقيق تورتيلا كاساديا دجاج",
    "category": "الفرخة",
    "description": "دقيق تورتيلا كاساديا، جبنة ميكس، بيكو دي جالو، صلصة دجاج مكسيكية",
    "price": 245,
    "image": "Quesadilla.jpg"
  },
  {
    "name": "شرائح الدجاج المقرمشة (ستريبس)",
    "category": "الفرخة",
    "description": "شرائح دجاج مقرمشة، بطاطا مقلية، خبز، سلطة كول سلو",
    "price": 199,
    "image": "CHICKEN-STRIPS.jpg",
    "options": [
      {
        "name": "3 قطع + 1 صلصة",
        "price": 199
      },
      {
        "name": "6 قطع + 2 صلصة",
        "price": 345
      },
      {
        "name": "9 قطع + 3 صلصات",
        "price": 450
      }
    ]
  },
  {
    "name": "برجر كيدز",
    "category": "وجبة الأطفال",
    "description": "برجر لحم بقري، شريحة جبن، خس، طماطم، كاتشب، بطاطا مقلية، عصير",
    "price": 179,
    "image": "Burger-Kids.jpg"
  },
  {
    "name": "دجاج مقرمش للأطفال",
    "category": "وجبة الأطفال",
    "description": "دجاج مقرمش، شريحة جبن، خس، طماطم، كاتشب، بطاطا مقلية، عصير",
    "price": 170,
    "image": "Chicken-Kids.jpg"
  },
  {
    "name": "وجبة ستريبس للأطفال",
    "category": "وجبة الأطفال",
    "description": "قطعتان من الستربس، قطعة خبز واحدة، بطاطس مقلية، عصير",
    "price": 179,
    "image": "Strips-Kids.jpg"
  },
  {
    "name": "روبيان ديناميت",
    "category": "المأكولات البحرية",
    "description": "روبيان مقلي مقرمش، سلطة كول سلو حارة، كزبرة طازجة، صلصة ديناميت",
    "price": 250,
    "image": "Bufflo-Shrimp.jpg"
  },
  {
    "name": "بان كيك (الفطائر)",
    "category": "الحلويات والمشروبات",
    "description": "فطائر بان كيك طرية بصوص النوتيلا أو زهرة اللوتس",
    "price": 85,
    "image": "Pancakes.jpg",
    "options": [
      {
        "name": "نوتيلا",
        "price": 85
      },
      {
        "name": "زهرة اللوتس",
        "price": 120
      }
    ]
  },
  {
    "name": "جيم بوي",
    "category": "الحلويات والمشروبات",
    "description": "آيس كريم، نوتيلا، لوتس بالبندق، بسكويت اللوتس",
    "price": 175,
    "image": "Gameboy.jpg"
  },
  {
    "name": "بودنغ الأرز",
    "category": "الحلويات والمشروبات",
    "description": "أرز باللبن كريمي غني",
    "price": 45,
    "image": ""
  },
  {
    "name": "آيس كريم (كوب)",
    "category": "الحلويات والمشروبات",
    "description": "بوظة / آيس كريم في كوب",
    "price": 45,
    "image": ""
  },
  {
    "name": "إسبريسو مفرد",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "price": 34,
    "image": ""
  },
  {
    "name": "إسبريسو مزدوج",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "price": 49,
    "image": ""
  },
  {
    "name": "إسبريسو ماكياتو",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "price": 40,
    "image": ""
  },
  {
    "name": "كافيه لاتيه",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "price": 75,
    "image": ""
  },
  {
    "name": "كابتشينو",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "price": 75,
    "image": ""
  },
  {
    "name": "فلات وايت",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "price": 75,
    "image": ""
  },
  {
    "name": "مقهى موكا",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "price": 75,
    "image": ""
  },
  {
    "name": "لاتيه إسباني ساخن",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "price": 85,
    "image": ""
  },
  {
    "name": "لاتيه اللوتس ساخن",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "price": 90,
    "image": ""
  },
  {
    "name": "لاتيه أوريو ساخن",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "price": 85,
    "image": ""
  },
  {
    "name": "باونتي لاتيه ساخن",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "price": 85,
    "image": ""
  },
  {
    "name": "لاتيه الفستق ساخن",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "price": 90,
    "image": ""
  },
  {
    "name": "أمريكانو",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "price": 60,
    "image": ""
  },
  {
    "name": "القهوة الفرنسية",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "price": 55,
    "image": ""
  },
  {
    "name": "القهوة التركية",
    "category": "الحلويات والمشروبات",
    "description": "قهوة تركية أصيلة",
    "price": 30,
    "image": "",
    "options": [
      {
        "name": "صغيرة (S)",
        "price": 30
      },
      {
        "name": "دبل (D)",
        "price": 45
      }
    ]
  },
  {
    "name": "نسكافيه",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "price": 70,
    "image": ""
  },
  {
    "name": "شوكولاتة ساخنة",
    "category": "الحلويات والمشروبات",
    "description": "مشروب ساخن",
    "price": 70,
    "image": ""
  },
  {
    "name": "شاي",
    "category": "الحلويات والمشروبات",
    "description": "مشروب ساخن",
    "price": 30,
    "image": ""
  },
  {
    "name": "الشاي الأخضر",
    "category": "الحلويات والمشروبات",
    "description": "مشروب ساخن",
    "price": 30,
    "image": ""
  },
  {
    "name": "شاي منكه",
    "category": "الحلويات والمشروبات",
    "description": "مشروب ساخن",
    "price": 35,
    "image": ""
  },
  {
    "name": "القهوة المثلجة",
    "category": "الحلويات والمشروبات",
    "description": "قهوة مثلجة منعشة",
    "price": 89,
    "image": ""
  },
  {
    "name": "لاتيه مثلج",
    "category": "الحلويات والمشروبات",
    "description": "قهوة مثلجة",
    "price": 89,
    "image": ""
  },
  {
    "name": "موكا مثلجة",
    "category": "الحلويات والمشروبات",
    "description": "قهوة مثلجة",
    "price": 89,
    "image": ""
  },
  {
    "name": "لاتيه إسباني مثلج",
    "category": "الحلويات والمشروبات",
    "description": "قهوة مثلجة",
    "price": 95,
    "image": ""
  },
  {
    "name": "باونتي لاتيه مثلج",
    "category": "الحلويات والمشروبات",
    "description": "قهوة مثلجة",
    "price": 95,
    "image": ""
  },
  {
    "name": "لاتيه أوريو مثلج",
    "category": "الحلويات والمشروبات",
    "description": "قهوة مثلجة",
    "price": 99,
    "image": ""
  },
  {
    "name": "لاتيه اللوتس مثلج",
    "category": "الحلويات والمشروبات",
    "description": "قهوة مثلجة",
    "price": 99,
    "image": ""
  },
  {
    "name": "لاتيه الفستق مثلج",
    "category": "الحلويات والمشروبات",
    "description": "قهوة مثلجة",
    "price": 110,
    "image": ""
  },
  {
    "name": "شاي مثلج كلاسيك",
    "category": "الحلويات والمشروبات",
    "description": "شاي مثلج منعش",
    "price": 45,
    "image": ""
  },
  {
    "name": "شاي مثلج بالليمون",
    "category": "الحلويات والمشروبات",
    "description": "شاي مثلج",
    "price": 45,
    "image": ""
  },
  {
    "name": "شاي مثلج بالخوخ",
    "category": "الحلويات والمشروبات",
    "description": "شاي مثلج",
    "price": 55,
    "image": ""
  },
  {
    "name": "شاي مثلج بالباشن فروت (عاطفة)",
    "category": "الحلويات والمشروبات",
    "description": "شاي مثلج",
    "price": 55,
    "image": ""
  },
  {
    "name": "شاي مثلج بتوت العُليق",
    "category": "الحلويات والمشروبات",
    "description": "شاي مثلج",
    "price": 55,
    "image": ""
  },
  {
    "name": "ميلك شيك الفانيليا",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم فانيليا، كريمة مخفوقة، رشات ملونة",
    "price": 85,
    "image": ""
  },
  {
    "name": "ميلك شيك الفراولة",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم فانيليا، كريمة مخفوقة، رشات ملونة",
    "price": 85,
    "image": ""
  },
  {
    "name": "ميلك شيك الشوكولاتة",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم شوكولاتة، كريمة مخفوقة، صلصة شوكولاتة، رشات ملونة",
    "price": 85,
    "image": ""
  },
  {
    "name": "مانجو شيك",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم فانيليا، كريمة مخفوقة، رشات ملونة",
    "price": 85,
    "image": ""
  },
  {
    "name": "ميلك شيك أوريو",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم فانيليا، كريمة مخفوقة، صلصة شوكولاتة، رشات ملونة",
    "price": 90,
    "image": ""
  },
  {
    "name": "ميلك شيك الكراميل المملح",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم فانيليا، كريمة مخفوقة، رشات ملونة",
    "price": 99,
    "image": ""
  },
  {
    "name": "مانجو توينكيز",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم فانيليا، كريمة مخفوقة، حبيبات سكر ملونة، توينكيز",
    "price": 99,
    "image": ""
  },
  {
    "name": "ميلك شيك توينكيز",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم فانيليا، كريمة مخفوقة، رشات ملونة",
    "price": 99,
    "image": ""
  },
  {
    "name": "ميلك شيك الفستق",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم فانيليا، كريمة مخفوقة، رشات ملونة",
    "price": 110,
    "image": ""
  },
  {
    "name": "ميلك شيك سنيكرز",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم فانيليا، كريمة مخفوقة، رشات ملونة",
    "price": 125,
    "image": ""
  },
  {
    "name": "لوتس شيك",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم فانيليا، كريمة مخفوقة، رشات ملونة",
    "price": 135,
    "image": ""
  },
  {
    "name": "فرابيه كلاسيكي",
    "category": "الحلويات والمشروبات",
    "description": "فرابيه مثلج",
    "price": 65,
    "image": ""
  },
  {
    "name": "موكا فرابيه",
    "category": "الحلويات والمشروبات",
    "description": "فرابيه مثلج",
    "price": 75,
    "image": ""
  },
  {
    "name": "فرابيه الكراميل",
    "category": "الحلويات والمشروبات",
    "description": "فرابيه مثلج",
    "price": 75,
    "image": ""
  },
  {
    "name": "فرابتشينو الفستق",
    "category": "الحلويات والمشروبات",
    "description": "فرابيه مثلج",
    "price": 75,
    "image": ""
  },
  {
    "name": "موهيتو كلاسيك",
    "category": "الحلويات والمشروبات",
    "description": "موهيتو منعش",
    "price": 75,
    "image": ""
  },
  {
    "name": "موهيتو باشون",
    "category": "الحلويات والمشروبات",
    "description": "موهيتو منعش",
    "price": 80,
    "image": ""
  },
  {
    "name": "موهيتو فراولة",
    "category": "الحلويات والمشروبات",
    "description": "موهيتو منعش",
    "price": 80,
    "image": ""
  },
  {
    "name": "موهيتو التوت المشكل",
    "category": "الحلويات والمشروبات",
    "description": "موهيتو منعش",
    "price": 80,
    "image": ""
  },
  {
    "name": "موهيتو مانجو",
    "category": "الحلويات والمشروبات",
    "description": "موهيتو منعش",
    "price": 85,
    "image": ""
  },
  {
    "name": "موهيتو البطيخ",
    "category": "الحلويات والمشروبات",
    "description": "موهيتو منعش",
    "price": 85,
    "image": ""
  },
  {
    "name": "موجيتو إلكتريك",
    "category": "الحلويات والمشروبات",
    "description": "موهيتو منعش",
    "price": 85,
    "image": ""
  },
  {
    "name": "موهيتو بالكرز",
    "category": "الحلويات والمشروبات",
    "description": "موهيتو منعش",
    "price": 85,
    "image": ""
  },
  {
    "name": "موهيتو كيوي",
    "category": "الحلويات والمشروبات",
    "description": "موهيتو منعش",
    "price": 85,
    "image": ""
  },
  {
    "name": "موهيتو بالرمان",
    "category": "الحلويات والمشروبات",
    "description": "موهيتو منعش",
    "price": 95,
    "image": ""
  },
  {
    "name": "مياه داساني الصغيرة",
    "category": "الحلويات والمشروبات",
    "description": "مياه معدنية",
    "price": 20,
    "image": ""
  },
  {
    "name": "آلة المشروبات الغازية",
    "category": "الحلويات والمشروبات",
    "description": "مشروب غازي",
    "price": 35,
    "image": ""
  },
  {
    "name": "كوكا كولا",
    "category": "الحلويات والمشروبات",
    "description": "مشروب غازي",
    "price": 45,
    "image": ""
  },
  {
    "name": "كوكاكولا زيرو",
    "category": "الحلويات والمشروبات",
    "description": "مشروب غازي",
    "price": 45,
    "image": ""
  },
  {
    "name": "سبرايت (شبح)",
    "category": "الحلويات والمشروبات",
    "description": "مشروب غازي",
    "price": 45,
    "image": ""
  },
  {
    "name": "سبرايت زيرو",
    "category": "الحلويات والمشروبات",
    "description": "مشروب غازي",
    "price": 45,
    "image": ""
  },
  {
    "name": "فانتا",
    "category": "الحلويات والمشروبات",
    "description": "مشروب غازي",
    "price": 45,
    "image": ""
  },
  {
    "name": "شويبس جولد (أناناس / خوخ)",
    "category": "الحلويات والمشروبات",
    "description": "مشروب غازي",
    "price": 45,
    "image": ""
  },
  {
    "name": "مشروب البطيخ",
    "category": "الحلويات والمشروبات",
    "description": "مشروب مثلج",
    "price": 49,
    "image": ""
  },
  {
    "name": "بيناكولادا",
    "category": "الحلويات والمشروبات",
    "description": "مشروب مثلج",
    "price": 49,
    "image": ""
  },
  {
    "name": "مشروب التوت",
    "category": "الحلويات والمشروبات",
    "description": "مشروب مثلج",
    "price": 49,
    "image": ""
  },
  {
    "name": "مشروب التوت المشكل",
    "category": "الحلويات والمشروبات",
    "description": "مشروب مثلج",
    "price": 49,
    "image": ""
  },
  {
    "name": "مشروب الطاقة ريد بول",
    "category": "الحلويات والمشروبات",
    "description": "مشروب طاقة",
    "price": 100,
    "image": ""
  },
  {
    "name": "ريد بول خالي من السكر",
    "category": "الحلويات والمشروبات",
    "description": "مشروب طاقة",
    "price": 100,
    "image": ""
  },
  {
    "name": "ريد بول الإصدار الأبيض",
    "category": "الحلويات والمشروبات",
    "description": "مشروب طاقة",
    "price": 100,
    "image": ""
  },
  {
    "name": "شاورما فتاح دجاج",
    "category": "الشاورما",
    "description": "شاورما دجاج، أرز بالأعشاب، خبز محمص، مخلل، صلصة (ثوم / ثوم حار)",
    "price": 179,
    "image": "Shawarma-Fattah-.jpg"
  },
  {
    "name": "شاورما فتة لحم بقري",
    "category": "الشاورما",
    "description": "شاورما لحم بقري، أرز بالأعشاب، خبز محمص، مخلل، صلصة طحينة",
    "price": 219,
    "image": "Shawarma-Fattah2-.jpg"
  },
  {
    "name": "خبز صاج مع شاورما دجاج (جديد!)",
    "category": "الشاورما",
    "description": "منتج جديد! شاورما دجاج في خبز صاج، بطاطا مقلية، صلصة ثوم، مخلل",
    "price": 169,
    "image": "Chicken-Shawarma.jpg"
  },
  {
    "name": "شاورما لحم بقري صاج (جديد!)",
    "category": "الشاورما",
    "description": "منتج جديد! خبز صاج، شاورما لحم بقري، بطاطا مقلية، صلصة طحينة، مخلل",
    "price": 189,
    "image": "Beef-Shawarma-Rocket.jpg"
  },
  {
    "name": "ساندوتش شاورما كعكة (بن)",
    "category": "الشاورما",
    "description": "شاورما دجاج أو لحم في خبز كعكة طري",
    "price": 69,
    "image": "Chicken-Shawarma-Bun.jpg",
    "options": [
      {
        "name": "فرخة (دجاج)",
        "price": 69
      },
      {
        "name": "لحم بقري",
        "price": 79
      }
    ]
  },
  {
    "name": "ساندوتش شاورما فيينا",
    "category": "الشاورما",
    "description": "شاورما دجاج أو لحم في خبز فيينا",
    "price": 99,
    "image": "Chicken-Shawarma.jpg",
    "options": [
      {
        "name": "فرخة (دجاج)",
        "price": 99
      },
      {
        "name": "لحم بقري",
        "price": 139
      }
    ]
  },
  {
    "name": "ساندوتش شاورما بريوش",
    "category": "الشاورما",
    "description": "شاورما دجاج أو لحم في خبز بريوش غني",
    "price": 129,
    "image": "Chicken-Shawarma-Bun.jpg",
    "options": [
      {
        "name": "فرخة (دجاج)",
        "price": 129
      },
      {
        "name": "لحم بقري",
        "price": 155
      }
    ]
  },
  {
    "name": "ساندوتش شاورما صاروخ",
    "category": "الشاورما",
    "description": "شاورما دجاج أو لحم ملفوف صاروخ",
    "price": 139,
    "image": "Beef-Shawarma-Rocket.jpg",
    "options": [
      {
        "name": "فرخة (دجاج)",
        "price": 139
      },
      {
        "name": "لحم بقري",
        "price": 159
      }
    ]
  },
  {
    "name": "لفائف البطاطس المقلية",
    "category": "سيامي",
    "description": "وجبة صيامي خفيفة ومقرمشة",
    "price": 59,
    "image": ""
  },
  {
    "name": "شاورما فتاح (سيامي)",
    "category": "سيامي",
    "description": "فتة شاورما نباتية صيامي",
    "price": 75,
    "image": ""
  },
  {
    "name": "بيني أرابياتا",
    "category": "سيامي",
    "description": "مكرونة بيني بصلصة الأرابياتا الحارة",
    "price": 59,
    "image": ""
  },
  {
    "name": "مهرجان الخضار",
    "category": "سيامي",
    "description": "تشكيلة خضروات متبلة ومشوية",
    "price": 125,
    "image": ""
  },
  {
    "name": "بطاطا مقلية وساندويتش شاورما (سيامي)",
    "category": "سيامي",
    "description": "ساندوتش شاورما صيامي مع بطاطا مقلية",
    "price": 65,
    "image": ""
  },
  {
    "name": "قطع الموزاريلا (سيامي)",
    "category": "سيامي",
    "description": "قطع مقرمشة صيامي",
    "price": 95,
    "image": ""
  }
];
