// بيانات المنيو الكاملة (عربي + إنجليزي) لمطعم بابلو & عبده
export const initialCategories = [
  {
    "ar": "السلطات",
    "en": "Salads",
    "icon": "🥗",
    "img": "Pablo-Salad.jpg"
  },
  {
    "ar": "المقبلات",
    "en": "Appetizers",
    "icon": "🧀",
    "img": "CHICKEN-POPCORN.jpg"
  },
  {
    "ar": "البطاطس المقلية",
    "en": "Loaded Fries",
    "icon": "🍟",
    "img": "Dynamite-Chicken.jpg"
  },
  {
    "ar": "الشرقيون",
    "en": "Oriental Grill",
    "icon": "🔥",
    "img": "shish-tawook-dish-Small.jpg"
  },
  {
    "ar": "المكسيكي",
    "en": "Mexican Kitchen",
    "icon": "🌮",
    "img": "Loaded-Nachos.jpg"
  },
  {
    "ar": "اللحم / البرجر / الهوت دوج",
    "en": "Beef Burgers & Hotdogs",
    "icon": "🍔",
    "img": "Pablo-burger-Small.jpg"
  },
  {
    "ar": "الفطير الحادق",
    "en": "Savory Feteer",
    "icon": "🥧",
    "img": "FETEER-GOURMET.jpg"
  },
  {
    "ar": "الفطير الحلو",
    "en": "Sweet Feteer",
    "icon": "🍯",
    "img": "SWEET-FETEER-.jpg"
  },
  {
    "ar": "الفرخة",
    "en": "Crispy Chicken",
    "icon": "🍗",
    "img": "Pablo-Chicken.jpg"
  },
  {
    "ar": "وجبة الأطفال",
    "en": "Kids Meals",
    "icon": "🧸",
    "img": "Burger-Kids.jpg"
  },
  {
    "ar": "المأكولات البحرية",
    "en": "Seafood",
    "icon": "🍤",
    "img": "Bufflo-Shrimp.jpg"
  },
  {
    "ar": "الحلويات والمشروبات",
    "en": "Desserts & Drinks",
    "icon": "🥤",
    "img": "Gameboy.jpg"
  },
  {
    "ar": "الشاورما",
    "en": "Shawarma",
    "icon": "🌯",
    "img": "Shawarma-Fattah-.jpg"
  },
  {
    "ar": "سيامي",
    "en": "Fasting / Vegan",
    "icon": "🌱",
    "img": ""
  }
];

export const defaultDeliveryZones = [
  {
    "name": "المنطقة الأولى (قريب من الفرع)",
    "nameEn": "Zone 1 (Nearby)",
    "fee": 25,
    "enabled": true
  },
  {
    "name": "المنطقة الثانية (وسط المدينة)",
    "nameEn": "Zone 2 (City Center)",
    "fee": 35,
    "enabled": true
  },
  {
    "name": "المنطقة الثالثة (مناطق بعيدة)",
    "nameEn": "Zone 3 (Extended Area)",
    "fee": 50,
    "enabled": true
  }
];

export const initialProducts = [
  {
    "name": "سلطة سيزر بالدجاج",
    "nameEn": "Chicken Caesar Salad",
    "category": "السلطات",
    "description": "دجاج مشوي، خس، خبز محمص، صلصة سيزر، جبنة بارميزان",
    "descriptionEn": "Grilled chicken, lettuce, croutons, Caesar dressing, parmesan cheese",
    "price": 199,
    "image": "Chicken-Caesar-Salad.jpg"
  },
  {
    "name": "سلطة بابلو",
    "nameEn": "Pablo Signature Salad",
    "category": "السلطات",
    "description": "دجاج مشوي، شرائح تورتيلا، بيكو دي جالو، جبنة مشكلة، فاصوليا حمراء، ذرة حلوة، جزر مبشور، ملفوف أحمر، صلصة رانش تشيميتشوري",
    "descriptionEn": "Grilled chicken, tortilla strips, pico de gallo, mixed cheese, red beans, sweet corn, shredded carrots, red cabbage, chimichurri ranch",
    "price": 210,
    "image": "Pablo-Salad.jpg",
    "featured": true
  },
  {
    "name": "معكرونة بالجبنة",
    "nameEn": "Mac & Cheese",
    "category": "المقبلات",
    "description": "معكرونة غنية بصلصة الجبنة الكريمية",
    "descriptionEn": "Creamy rich cheese sauce pasta",
    "price": 99,
    "image": "Mac.jpg"
  },
  {
    "name": "برجر ماك أند تشيز",
    "nameEn": "Mac & Cheese Smash Burger",
    "category": "المقبلات",
    "description": "ماك أند تشيز، برجر سماش، شريحة جبن، صلصة بابلو",
    "descriptionEn": "Mac & cheese, smash patty, cheese slice, Pablo special sauce",
    "price": 145,
    "image": "New-Items5-Small.jpg"
  },
  {
    "name": "قطع دجاج بوب كورن",
    "nameEn": "Chicken Popcorn Bites",
    "category": "المقبلات",
    "description": "اختيار الصلصة: سريراتشا بالعسل، بافلو، الجبن، المايونيز الحارة، حلوة وحامضة، ترياكي، باربيكيو",
    "descriptionEn": "Choice of sauce: honey sriracha, buffalo, cheese, spicy mayo, sweet & sour, teriyaki, or BBQ",
    "price": 135,
    "image": "CHICKEN-POPCORN.jpg"
  },
  {
    "name": "معكرونة بالجبنة مقلية",
    "nameEn": "Fried Mac & Cheese Balls",
    "category": "المقبلات",
    "description": "كرات معكرونة بالجبنة مقلية مع صلصة مارينارا",
    "descriptionEn": "Crispy fried mac & cheese served with marinara sauce",
    "price": 89,
    "image": "Fried-Mac-And-Cheese.jpg"
  },
  {
    "name": "فلفل هالبينو",
    "nameEn": "Jalapeño Poppers",
    "category": "المقبلات",
    "description": "فلفل هالبينو محشو بصلصة رانش وجبنة",
    "descriptionEn": "Crispy jalapeño poppers stuffed with cheese & ranch sauce",
    "price": 89,
    "image": "Jalapeno-Poppers.jpg"
  },
  {
    "name": "مومبار بوبس",
    "nameEn": "Mombar Pops",
    "category": "المقبلات",
    "description": "مومبار بوبس مقرمش مع صلصة كوكتيل حارة",
    "descriptionEn": "Crispy mombar bites served with spicy cocktail sauce",
    "price": 89,
    "image": "Mombar-Pops.jpg"
  },
  {
    "name": "قطع موزاريلا",
    "nameEn": "Mozzarella Bites",
    "category": "المقبلات",
    "description": "قطع موزاريلا مقرمشة مع صلصة مارينارا",
    "descriptionEn": "Golden mozzarella bites served with marinara sauce",
    "price": 110,
    "image": "Mozzarella-Bites.jpg"
  },
  {
    "name": "رقائق التورتيلا مع السالسا والجبن",
    "nameEn": "Tortilla Chips & Salsa",
    "category": "المقبلات",
    "description": "رقائق التورتيلا المقرمشة مع صلصة السالسا المكسيكية وصلصة الجبن",
    "descriptionEn": "Crispy tortilla chips with Mexican salsa and cheese sauce",
    "price": 99,
    "image": "Chips-Salsa.jpg"
  },
  {
    "name": "بطاطس مقلية عادية",
    "nameEn": "Classic French Fries",
    "category": "البطاطس المقلية",
    "description": "بطاطس مقلية ذهبية مقرمشة",
    "descriptionEn": "Golden crispy french fries",
    "price": 55,
    "image": "Fries.jpg",
    "options": [
      {
        "name": "R (عادي)",
        "nameEn": "Regular (R)",
        "price": 55
      },
      {
        "name": "L (كبير)",
        "nameEn": "Large (L)",
        "price": 75
      }
    ]
  },
  {
    "name": "بطاطس مقلية بالجبنة",
    "nameEn": "Cheese Fries",
    "category": "البطاطس المقلية",
    "description": "بطاطس مقلية مع صلصة الجبنة",
    "descriptionEn": "Crispy fries topped with melted cheese sauce",
    "price": 89,
    "image": "Cheese.jpg",
    "options": [
      {
        "name": "R (عادي)",
        "nameEn": "Regular (R)",
        "price": 89
      },
      {
        "name": "L (كبير)",
        "nameEn": "Large (L)",
        "price": 149
      }
    ]
  },
  {
    "name": "بطاطس دجاج بافلو",
    "nameEn": "Buffalo Chicken Fries",
    "category": "البطاطس المقلية",
    "description": "بطاطس مقلية، دجاج بافلو، صلصة الجبن، صلصة الرانش",
    "descriptionEn": "Fries, buffalo chicken, cheese sauce, ranch dressing",
    "price": 169,
    "image": "Buffalo.jpg",
    "options": [
      {
        "name": "R (85 جم دجاج)",
        "nameEn": "Regular (85g Chicken)",
        "price": 169
      },
      {
        "name": "L (170 جم دجاج)",
        "nameEn": "Large (170g Chicken)",
        "price": 279
      }
    ]
  },
  {
    "name": "بطاطس دجاج ديناميت",
    "nameEn": "Dynamite Chicken Fries",
    "category": "البطاطس المقلية",
    "description": "بطاطس ألوميت، دجاج بوب كورن، شيتوس حار، صلصة ديناميت، صلصة رانش",
    "descriptionEn": "Allumette fries, popcorn chicken, hot Cheetos, dynamite sauce, ranch",
    "price": 165,
    "image": "Dynamite-Chicken.jpg",
    "options": [
      {
        "name": "R (85 جم دجاج)",
        "nameEn": "Regular (85g Chicken)",
        "price": 165
      },
      {
        "name": "L (170 جم دجاج)",
        "nameEn": "Large (170g Chicken)",
        "price": 275
      }
    ]
  },
  {
    "name": "بطاطس أنيمال فرايز",
    "nameEn": "Animal Style Fries",
    "category": "البطاطس المقلية",
    "description": "بطاطس مقلية، بصل مكرمل، صلصة بابلو",
    "descriptionEn": "French fries, caramelized onions, Pablo signature sauce",
    "price": 79,
    "image": "Animal.jpg",
    "options": [
      {
        "name": "R (عادي)",
        "nameEn": "Regular (R)",
        "price": 79
      },
      {
        "name": "L (كبير)",
        "nameEn": "Large (L)",
        "price": 135
      }
    ]
  },
  {
    "name": "بطاطس مقلية بالجبنة والفلفل الحار",
    "nameEn": "Chili Cheese Fries",
    "category": "البطاطس المقلية",
    "description": "لحم بقري كون كارني بالفلفل الحار، صلصة الجبن، هالبينو، صلصة رانش",
    "descriptionEn": "Beef chili con carne, cheese sauce, jalapeños, ranch sauce",
    "price": 165,
    "image": "Chili-Cheese.jpg",
    "options": [
      {
        "name": "R (عادي)",
        "nameEn": "Regular (R)",
        "price": 165
      },
      {
        "name": "L (كبير)",
        "nameEn": "Large (L)",
        "price": 275
      }
    ]
  },
  {
    "name": "بطاطس مكسيكية مقلية",
    "nameEn": "Mexican Brisket Fries",
    "category": "البطاطس المقلية",
    "description": "لحم بريسكت، بيكو دي جالو، كريمة حامضة، صلصة، صلصة جبن، صلصة تشيميتشوري، جواكامولي",
    "descriptionEn": "Shredded brisket, pico de gallo, sour cream, salsa, cheese sauce, chimichurri, guacamole",
    "price": 159,
    "image": "Mexican.jpg",
    "options": [
      {
        "name": "R (عادي)",
        "nameEn": "Regular (R)",
        "price": 159
      },
      {
        "name": "L (كبير)",
        "nameEn": "Large (L)",
        "price": 245
      }
    ]
  },
  {
    "name": "وجبة إكسبلود 1",
    "nameEn": "Explode Box 1",
    "category": "البطاطس المقلية",
    "description": "بطاطس مقلية، معكرونة بالجبنة، شرائح دجاج، شيتوس حار",
    "descriptionEn": "French fries, mac & cheese, crispy chicken strips, hot Cheetos",
    "price": 189,
    "image": "New-Items10.jpg",
    "featured": true
  },
  {
    "name": "شيش طاووق (طبق)",
    "nameEn": "Shish Tawook Platter",
    "category": "الشرقيون",
    "description": "دجاج مشوي، أرز بالأعشاب، مخلل، صلصة ثوم",
    "descriptionEn": "Grilled shish tawook chicken, herbed rice, pickles, garlic dip",
    "price": 229,
    "image": "shish-tawook-dish-Small.jpg"
  },
  {
    "name": "نصف دجاجة مشوية منزوعة العظم",
    "nameEn": "Half Boneless Grilled Chicken",
    "category": "الشرقيون",
    "description": "نصف دجاجة مشوية منزوعة العظم، أرز بالأعشاب، مخلل، صلصة ثوم",
    "descriptionEn": "Half boneless charcoal grilled chicken, herbed rice, pickles, garlic sauce",
    "price": 285,
    "image": "Grilled-Boneless-Chicken.jpg"
  },
  {
    "name": "كفتة مشوية (طبق)",
    "nameEn": "Grilled Kofta Platter",
    "category": "الشرقيون",
    "description": "كفتة مشوية، أرز بالأعشاب، مخلل، صوص طحينة",
    "descriptionEn": "Charcoal grilled kofta, herbed rice, pickles, tahini sauce",
    "price": 199,
    "image": "Grilled-Kofta-1.jpg"
  },
  {
    "name": "حواوشي عبدو",
    "nameEn": "Abdo Special Hawawshi",
    "category": "الشرقيون",
    "description": "مشوي على الفحم أو على سطح مستو (جريل)",
    "descriptionEn": "Charcoal grilled or flat-top griddled spiced meat hawawshi",
    "price": 125,
    "image": "Hawawshi-3.jpg",
    "options": [
      {
        "name": "مشوي على الفحم",
        "nameEn": "Charcoal Grilled",
        "price": 125
      },
      {
        "name": "على سطح مستو",
        "nameEn": "Flat-Top Griddled",
        "price": 125
      }
    ]
  },
  {
    "name": "خبز حواوشي ناشفيل",
    "nameEn": "Nashville Hot Hawawshi",
    "category": "الشرقيون",
    "description": "لحم حواوشي، طحينة، زيت ناشفيل الحار",
    "descriptionEn": "Spiced hawawshi meat, tahini, Nashville hot oil",
    "price": 149,
    "image": "Pablo_Coco-9.jpg"
  },
  {
    "name": "شيش طاووق (ساندوتش)",
    "nameEn": "Shish Tawook Sandwich",
    "category": "الشرقيون",
    "description": "دجاج شيش طاووق، مخلل خيار، صلصة ثوم، خبز صغير",
    "descriptionEn": "Grilled shish tawook, cucumber pickles, garlic sauce, petit pain bread",
    "price": 110,
    "image": "Shish-Tawook.jpg"
  },
  {
    "name": "كفتة مشوية على الفحم (ساندوتش)",
    "nameEn": "Charcoal Kofta Sandwich",
    "category": "الشرقيون",
    "description": "كفتة مشوية، صوص طحينة، خبز بيتي بان",
    "descriptionEn": "Charcoal grilled kofta, tahini sauce, petit pain bread",
    "price": 110,
    "image": "Kofta.jpg"
  },
  {
    "name": "سجق شرقي",
    "nameEn": "Oriental Sojok Sandwich",
    "category": "الشرقيون",
    "description": "سجق شرقي، طماطم، بصل، خردل، خبز صغير",
    "descriptionEn": "Oriental spiced sausage, tomatoes, onions, mustard, petit pain bread",
    "price": 75,
    "image": "Oriental-Sojok.jpg"
  },
  {
    "name": "كبد إسكندراني",
    "nameEn": "Alexandrian Liver Sandwich",
    "category": "الشرقيون",
    "description": "كبدة إسكندراني، فلفل أخضر حار، فلفل أخضر حلو، صلصة طحينة، خبز صغير",
    "descriptionEn": "Alexandrian spiced liver, hot & sweet green peppers, tahini sauce",
    "price": 79,
    "image": "Alexandrian-Liver.jpg"
  },
  {
    "name": "سكالانس",
    "nameEn": "Sakalans Sweet Sandwich",
    "category": "الشرقيون",
    "description": "حلاوة طحينية، عسل، قشطة بلدي، خبز بيتي بان",
    "descriptionEn": "Halawa, honey, fresh clotted cream (Qishta) in petit pain bread",
    "price": 55,
    "image": "Skalans.jpg"
  },
  {
    "name": "بوريتو دجاج مكسيكي",
    "nameEn": "Mexican Chicken Burrito",
    "category": "المكسيكي",
    "description": "أرز مكسيكي، بصل، فاصوليا حمراء، فلفل رومي، بيكو دي جالو، ذرة حلوة، صلصة رانش، دجاج، جبنة مشكلة، خس، شيتوس، وصلصة ديناميت لإضافة نكهة حارة",
    "descriptionEn": "Mexican rice, onions, red beans, bell peppers, pico de gallo, sweet corn, ranch, chicken, mixed cheese, lettuce, Cheetos, optional spicy dynamite sauce",
    "price": 235,
    "image": "Mombar-Pops-Small.jpg",
    "options": [
      {
        "name": "إبداعي",
        "nameEn": "Original",
        "price": 235
      },
      {
        "name": "حار (ديناميت)",
        "nameEn": "Spicy (Dynamite)",
        "price": 235
      }
    ]
  },
  {
    "name": "بوريتو لحم بقري مكسيكي",
    "nameEn": "Mexican Beef Burrito",
    "category": "المكسيكي",
    "description": "أرز مكسيكي، بصل، فاصوليا حمراء، فلفل رومي، بيكو دي جالو، صلصة طماطم، ذرة حلوة، جبنة مشكلة، لحم بقري، خس، شيتوس، وصلصة ديناميت لإضافة نكهة حارة",
    "descriptionEn": "Mexican rice, onions, red beans, bell peppers, pico de gallo, tomato salsa, sweet corn, mixed cheese, beef, lettuce, Cheetos, optional spicy dynamite sauce",
    "price": 239,
    "image": "New-Items11-Small.jpg",
    "options": [
      {
        "name": "إبداعي",
        "nameEn": "Original",
        "price": 239
      },
      {
        "name": "حار (ديناميت)",
        "nameEn": "Spicy (Dynamite)",
        "price": 239
      }
    ]
  },
  {
    "name": "ناتشوز محشوة",
    "nameEn": "Loaded Beef Nachos",
    "category": "المكسيكي",
    "description": "تورتيلا ذرة، لحم بقري تشيلي كون كارني، هالبينو، خس، بيكو دي جالو، جواكامولي، كريمة حامضة، صلصة جبن",
    "descriptionEn": "Corn tortilla chips, chili con carne beef, jalapeños, lettuce, pico de gallo, guacamole, sour cream, cheese sauce",
    "price": 275,
    "image": "Loaded-Nachos.jpg"
  },
  {
    "name": "رقائق التورتيلا مع صلصة السالسا والجبن",
    "nameEn": "Tortilla Chips with Salsa & Cheese",
    "category": "المكسيكي",
    "description": "رقائق التورتيلا مع صلصة السالسا المكسيكية وصلصة الجبن",
    "descriptionEn": "Crispy tortilla chips with Mexican salsa and warm cheese dip",
    "price": 99,
    "image": "Chips-Salsa.jpg"
  },
  {
    "name": "دقيق تورتيلا كاساديا",
    "nameEn": "Chicken Flour Quesadilla",
    "category": "المكسيكي",
    "description": "دقيق تورتيلا كاساديا، جبنة ميكس، بيكو دي جالو، صلصة دجاج مكسيكية",
    "descriptionEn": "Flour tortilla quesadilla stuffed with mixed cheese, pico de gallo, and Mexican chicken",
    "price": 245,
    "image": "Quesadilla.jpg"
  },
  {
    "name": "تاكو بريسكيت دي جالو",
    "nameEn": "Brisket De Gallo Tacos",
    "category": "المكسيكي",
    "description": "2 صدفة تاكو طرية، لحم بريسكت، خس، بيكو دي جالو، صلصة الجبن، صلصة تشيميتشوري",
    "descriptionEn": "2 soft taco shells, shredded brisket, lettuce, pico de gallo, cheese sauce, chimichurri",
    "price": 185,
    "image": "Taco1.jpg"
  },
  {
    "name": "تاكو شرائح دجاج",
    "nameEn": "Chicken Strips Tacos",
    "category": "المكسيكي",
    "description": "2 صدف تاكو طري، شرائح دجاج، خس، بيكو دي جالو، صوص البوليتو، صوص جبنة",
    "descriptionEn": "2 soft taco shells, crispy chicken strips, lettuce, pico de gallo, El Pollito sauce, cheese sauce",
    "price": 149,
    "image": "Taco2.jpg"
  },
  {
    "name": "برجر بابلو",
    "nameEn": "Pablo Signature Burger",
    "category": "اللحم / البرجر / الهوت دوج",
    "description": "صلصة بابلو، خيار مخلل، شريحة بصل، خس، طماطم، شريحة جبن (+70 ج للوجبة المجمعة)",
    "descriptionEn": "Pablo sauce, pickles, onion slice, lettuce, tomato, cheese slice (+70 EGP for Combo Meal)",
    "price": 125,
    "image": "Pablo-burger-Small.jpg",
    "imageAlt": "Pablo-Small.jpg",
    "featured": true,
    "options": [
      {
        "name": "سماش برجر S",
        "nameEn": "Smash Burger S",
        "price": 125
      },
      {
        "name": "سماش برجر D",
        "nameEn": "Smash Burger D",
        "price": 220
      },
      {
        "name": "سماش برجر T",
        "nameEn": "Smash Burger T",
        "price": 275
      },
      {
        "name": "فطيرة عادية 200 جم",
        "nameEn": "Regular Patty 200g",
        "price": 199
      },
      {
        "name": "سماش S + وجبة مجمعة",
        "nameEn": "Smash S + Combo",
        "price": 195
      },
      {
        "name": "سماش D + وجبة مجمعة",
        "nameEn": "Smash D + Combo",
        "price": 290
      },
      {
        "name": "سماش T + وجبة مجمعة",
        "nameEn": "Smash T + Combo",
        "price": 345
      },
      {
        "name": "200 جم + وجبة مجمعة",
        "nameEn": "200g + Combo",
        "price": 269
      }
    ]
  },
  {
    "name": "برجر لحم بقري مقدد DDR",
    "nameEn": "DDR Crispy Beef Burger",
    "category": "اللحم / البرجر / الهوت دوج",
    "description": "لحم بقري مقدد من DDR، دوريتوس، خيار مخلل، صلصة ديناميت، صلصة رانش، شريحة جبن (+70 ج للوجبة المجمعة)",
    "descriptionEn": "DDR beef bacon, Doritos, pickles, dynamite sauce, ranch sauce, cheese slice (+70 EGP for Combo)",
    "price": 175,
    "image": "DDR-2-Small.jpg",
    "imageAlt": "New-Items6-Small-1.jpg",
    "options": [
      {
        "name": "سماش برجر S",
        "nameEn": "Smash Burger S",
        "price": 175
      },
      {
        "name": "سماش برجر D",
        "nameEn": "Smash Burger D",
        "price": 235
      },
      {
        "name": "فطيرة عادية 200 جم",
        "nameEn": "Regular Patty 200g",
        "price": 220
      },
      {
        "name": "سماش S + وجبة مجمعة",
        "nameEn": "Smash S + Combo",
        "price": 245
      },
      {
        "name": "سماش D + وجبة مجمعة",
        "nameEn": "Smash D + Combo",
        "price": 305
      },
      {
        "name": "200 جم + وجبة مجمعة",
        "nameEn": "200g + Combo",
        "price": 290
      }
    ]
  },
  {
    "name": "برجر لحم مقدد مدخن",
    "nameEn": "Smoked Bacon BBQ Burger",
    "category": "اللحم / البرجر / الهوت دوج",
    "description": "لحم مقدد مدخن، بصل مقلي، خيار مخلل، خس، شريحة جبن، صلصة باربيكيو مدخنة، صلصة أيولي بالثوم (+70 ج للوجبة المجمعة)",
    "descriptionEn": "Smoked bacon, crispy fried onions, pickles, lettuce, cheese slice, smoked BBQ & garlic aioli (+70 EGP for Combo)",
    "price": 155,
    "image": "Smoked-bacon-bbq-Small.jpg",
    "imageAlt": "Smoked-Bacon-BBQ.jpg",
    "options": [
      {
        "name": "سماش برجر S",
        "nameEn": "Smash Burger S",
        "price": 155
      },
      {
        "name": "سماش برجر D",
        "nameEn": "Smash Burger D",
        "price": 225
      },
      {
        "name": "فطيرة عادية 200 جم",
        "nameEn": "Regular Patty 200g",
        "price": 225
      },
      {
        "name": "سماش S + وجبة مجمعة",
        "nameEn": "Smash S + Combo",
        "price": 225
      },
      {
        "name": "سماش D + وجبة مجمعة",
        "nameEn": "Smash D + Combo",
        "price": 295
      },
      {
        "name": "200 جم + وجبة مجمعة",
        "nameEn": "200g + Combo",
        "price": 295
      }
    ]
  },
  {
    "name": "برجر فطر سوتيه",
    "nameEn": "Gravy Mushroom Burger",
    "category": "اللحم / البرجر / الهوت دوج",
    "description": "فطر سوتيه مع مرق اللحم، خيار مخلل، بصل، شريحة جبن، صلصة جبن مع مرق اللحم (+70 ج للوجبة المجمعة)",
    "descriptionEn": "Sautéed mushrooms with beef gravy, pickles, onions, cheese slice, gravy cheese sauce (+70 EGP for Combo)",
    "price": 154,
    "image": "Gravy-mushroom-Small.jpg",
    "imageAlt": "Gravy-Small.jpg",
    "options": [
      {
        "name": "سماش برجر S",
        "nameEn": "Smash Burger S",
        "price": 154
      },
      {
        "name": "سماش برجر D",
        "nameEn": "Smash Burger D",
        "price": 239
      },
      {
        "name": "فطيرة عادية 200 جم",
        "nameEn": "Regular Patty 200g",
        "price": 219
      },
      {
        "name": "سماش S + وجبة مجمعة",
        "nameEn": "Smash S + Combo",
        "price": 224
      },
      {
        "name": "سماش D + وجبة مجمعة",
        "nameEn": "Smash D + Combo",
        "price": 309
      },
      {
        "name": "200 جم + وجبة مجمعة",
        "nameEn": "200g + Combo",
        "price": 289
      }
    ]
  },
  {
    "name": "برجر بابلو دونات (جديد!)",
    "nameEn": "Pablo Donut Burger (NEW!)",
    "category": "اللحم / البرجر / الهوت دوج",
    "description": "منتج جديد! خبز دونات، قطعة برجر مهروسة، شريحة جبن، طماطم، خس، مخلل، صلصة بابلو (+70 ج للوجبة المجمعة)",
    "descriptionEn": "NEW! Glazed donut bun, smashed beef patty, cheese slice, tomato, lettuce, pickles, Pablo sauce (+70 EGP for Combo)",
    "price": 199,
    "image": "Pablo_Coco-10.jpg",
    "imageAlt": "Pablo_Coco-11-1.jpg",
    "featured": true,
    "options": [
      {
        "name": "سماش برجر S",
        "nameEn": "Smash Burger S",
        "price": 199
      },
      {
        "name": "سماش برجر D",
        "nameEn": "Smash Burger D",
        "price": 259
      },
      {
        "name": "سماش S + وجبة مجمعة",
        "nameEn": "Smash S + Combo",
        "price": 269
      },
      {
        "name": "سماش D + وجبة مجمعة",
        "nameEn": "Smash D + Combo",
        "price": 329
      }
    ]
  },
  {
    "name": "برجر محشو على طريقة GTA",
    "nameEn": "GTA Stuffed Burger",
    "category": "اللحم / البرجر / الهوت دوج",
    "description": "برجر محشو على طريقة جي تي أي، صلصة إل بوليتو، خس، طماطم، خبز بريوش",
    "descriptionEn": "GTA style cheese-stuffed burger, El Pollito sauce, lettuce, tomato, brioche bun",
    "price": 199,
    "image": "GTA-Small.jpg",
    "options": [
      {
        "name": "ساندوتش فقط",
        "nameEn": "Sandwich Only",
        "price": 199
      },
      {
        "name": "وجبة مجمعة (+70 ج)",
        "nameEn": "Combo Meal (+70 EGP)",
        "price": 269
      }
    ]
  },
  {
    "name": "ساندوتش فيلي ستيك",
    "nameEn": "Philly Cheesesteak Sandwich",
    "category": "اللحم / البرجر / الهوت دوج",
    "description": "شريحة لحم ريب آي، مشروم، بصل، صلصة مايونيز بالخردل وصلصة الجبن",
    "descriptionEn": "Ribeye steak slices, mushrooms, onions, mustard mayo & warm cheese sauce",
    "price": 255,
    "image": "Philly-Steak-Sandwich.jpg",
    "options": [
      {
        "name": "ساندوتش فقط",
        "nameEn": "Sandwich Only",
        "price": 255
      },
      {
        "name": "وجبة مجمعة (+70 ج)",
        "nameEn": "Combo Meal (+70 EGP)",
        "price": 325
      }
    ]
  },
  {
    "name": "هوت دوغ نيويورك الكلاسيكي",
    "nameEn": "Classic NY Hotdog",
    "category": "اللحم / البرجر / الهوت دوج",
    "description": "بصل مقطع، كاتشب، خردل، مايونيز (+70 ج للوجبة المجمعة)",
    "descriptionEn": "Chopped onions, ketchup, mustard, mayonnaise (+70 EGP for Combo)",
    "price": 99,
    "image": "Classic-NY.jpg",
    "options": [
      {
        "name": "ساندوتش فقط",
        "nameEn": "Sandwich Only",
        "price": 99
      },
      {
        "name": "وجبة مجمعة (+70 ج)",
        "nameEn": "Combo Meal (+70 EGP)",
        "price": 169
      }
    ]
  },
  {
    "name": "هوت دوغ مكسيكي",
    "nameEn": "Mexican Hotdog",
    "category": "اللحم / البرجر / الهوت دوج",
    "description": "هوت دوغ مقطع، فلفل رومي مشكل، شريحة بصل، زيتون أسود، جبنة موزاريلا، صلصة بافلو",
    "descriptionEn": "Sliced hotdog, mixed bell peppers, onion slices, black olives, mozzarella, buffalo sauce",
    "price": 125,
    "image": "Mexican-Hotdog.jpg",
    "options": [
      {
        "name": "ساندوتش فقط",
        "nameEn": "Sandwich Only",
        "price": 125
      },
      {
        "name": "وجبة مجمعة (+70 ج)",
        "nameEn": "Combo Meal (+70 EGP)",
        "price": 195
      }
    ]
  },
  {
    "name": "هوت دوغ بريسكت",
    "nameEn": "Brisket Loaded Hotdog",
    "category": "اللحم / البرجر / الهوت دوج",
    "description": "بريسكت مبشور، مخلل، بصل مكعبات، صلصة باربيكيو بالعسل، صلصة جبن",
    "descriptionEn": "Shredded smoked brisket, pickles, diced onions, honey BBQ sauce, cheese sauce",
    "price": 165,
    "image": "Brisket-Hotdog.jpg",
    "options": [
      {
        "name": "ساندوتش فقط",
        "nameEn": "Sandwich Only",
        "price": 165
      },
      {
        "name": "وجبة مجمعة (+70 ج)",
        "nameEn": "Combo Meal (+70 EGP)",
        "price": 235
      }
    ]
  },
  {
    "name": "فطير خضراوات",
    "nameEn": "Veggie Gourmet Feteer",
    "category": "الفطير الحادق",
    "description": "فلفل أخضر، طماطم، زيتون، جبنة رومي",
    "descriptionEn": "Green peppers, tomatoes, olives, aged Roumy cheese",
    "price": 79,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "nameEn": "LADE (Large)",
        "price": 150
      },
      {
        "name": "لفافة",
        "nameEn": "Roll",
        "price": 79
      }
    ]
  },
  {
    "name": "فطير سوجوك كيري",
    "nameEn": "Sojok & Kiri Feteer",
    "category": "الفطير الحادق",
    "description": "سجق، فلفل أخضر، طماطم، زيتون، جبنة رومي، جبنة موزاريلا، جبنة شيدر حمراء، جبنة كيري",
    "descriptionEn": "Oriental sausage, green peppers, tomatoes, olives, Roumy, mozzarella, red cheddar, Kiri cheese",
    "price": 169,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "nameEn": "LADE (Large)",
        "price": 325
      },
      {
        "name": "لفافة",
        "nameEn": "Roll",
        "price": 169
      }
    ]
  },
  {
    "name": "فطير سجق",
    "nameEn": "Oriental Sausage Feteer",
    "category": "الفطير الحادق",
    "description": "سجق، فلفل أخضر، طماطم، زيتون، جبنة رومي، جبنة موزاريلا، جبنة شيدر حمراء",
    "descriptionEn": "Sausage, green peppers, tomatoes, olives, Roumy, mozzarella, red cheddar",
    "price": 160,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "nameEn": "LADE (Large)",
        "price": 299
      },
      {
        "name": "لفافة",
        "nameEn": "Roll",
        "price": 160
      }
    ]
  },
  {
    "name": "فطير مزيج من الجبن",
    "nameEn": "Four Cheese Mix Feteer",
    "category": "الفطير الحادق",
    "description": "جبن كيري، جبن شيدر، جبن موزاريلا، جبن رومي، فلفل رومي مشكل، طماطم، زيتون",
    "descriptionEn": "Kiri, cheddar, mozzarella, Roumy cheese, mixed bell peppers, tomatoes, olives",
    "price": 149,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "nameEn": "LADE (Large)",
        "price": 289
      },
      {
        "name": "لفافة",
        "nameEn": "Roll",
        "price": 149
      }
    ]
  },
  {
    "name": "فطير بسطرمة كيري",
    "nameEn": "Pastrami & Kiri Feteer",
    "category": "الفطير الحادق",
    "description": "بسطرمة، طماطم، فلفل أخضر، جبنة كيري، جبنة موتزاريلا، جبنة شيدر حمراء",
    "descriptionEn": "Cured pastrami, tomatoes, green peppers, Kiri, mozzarella, red cheddar",
    "price": 199,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "nameEn": "LADE (Large)",
        "price": 375
      },
      {
        "name": "لفافة",
        "nameEn": "Roll",
        "price": 199
      }
    ]
  },
  {
    "name": "فطير دجاج باسترامي كيري",
    "nameEn": "Chicken Pastrami & Kiri Feteer",
    "category": "الفطير الحادق",
    "description": "دجاج مشوي، باسترامي كيري بالجبنة، جبنة مشكلة، طماطم، فلفل أخضر",
    "descriptionEn": "Grilled chicken, pastrami, Kiri cheese, mixed cheese, tomatoes, green peppers",
    "price": 215,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "nameEn": "LADE (Large)",
        "price": 370
      },
      {
        "name": "لفافة",
        "nameEn": "Roll",
        "price": 215
      }
    ]
  },
  {
    "name": "فطير دجاج بافلو رانش",
    "nameEn": "Buffalo Ranch Chicken Feteer",
    "category": "الفطير الحادق",
    "description": "دجاج مشوي، طماطم، فلفل أخضر، جبنة رومي، جبنة موزاريلا، جبنة شيدر حمراء، صلصة بافلو، صلصة رانش",
    "descriptionEn": "Grilled chicken, tomatoes, green peppers, mixed cheeses, buffalo & ranch sauces",
    "price": 385,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "nameEn": "LADE (Large)",
        "price": 385
      }
    ]
  },
  {
    "name": "فطير دجاج ديناميت",
    "nameEn": "Dynamite Chicken Feteer",
    "category": "الفطير الحادق",
    "description": "دجاج مقلي مقرمش، شيتوس حار، هالبينو، جبنة رومي، جبنة موزاريلا، جبنة شيدر حمراء، صلصة كوكتيل حارة",
    "descriptionEn": "Crispy fried chicken, hot Cheetos, jalapeños, mixed cheeses, spicy cocktail sauce",
    "price": 360,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "nameEn": "LADE (Large)",
        "price": 360
      }
    ]
  },
  {
    "name": "فطير روبيان",
    "nameEn": "Seafood Shrimp Feteer",
    "category": "الفطير الحادق",
    "description": "روبيان، كاليماري، أصابع سلطعون، فلفل أخضر، جبنة رومي، جبنة موزاريلا، جبنة شيدر حمراء",
    "descriptionEn": "Shrimp, calamari, crab sticks, green peppers, Roumy, mozzarella, red cheddar",
    "price": 225,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "nameEn": "LADE (Large)",
        "price": 375
      },
      {
        "name": "لفافة",
        "nameEn": "Roll",
        "price": 225
      }
    ]
  },
  {
    "name": "فطير روبيان رانش بالمأكولات البحرية",
    "nameEn": "Seafood Ranch Shrimp Feteer",
    "category": "الفطير الحادق",
    "description": "روبيان، كاليماري، أصابع السلطعون، فلفل أخضر، جبنة رومي، جبنة موزاريلا، جبنة شيدر حمراء، صلصة رانش",
    "descriptionEn": "Shrimp, calamari, crab sticks, green peppers, mixed cheeses, creamy ranch sauce",
    "price": 225,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "nameEn": "LADE (Large)",
        "price": 375
      },
      {
        "name": "لفافة",
        "nameEn": "Roll",
        "price": 225
      }
    ]
  },
  {
    "name": "فطير تونة",
    "nameEn": "Tuna Melt Feteer",
    "category": "الفطير الحادق",
    "description": "تونة، بصل، فلفل أخضر، زيتون، طماطم، جبنة رومي، جبنة موزاريلا، جبنة شيدر حمراء",
    "descriptionEn": "Tuna, onions, green peppers, olives, tomatoes, Roumy, mozzarella, red cheddar",
    "price": 165,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "nameEn": "LADE (Large)",
        "price": 299
      },
      {
        "name": "لفافة",
        "nameEn": "Roll",
        "price": 165
      }
    ]
  },
  {
    "name": "فطير مزيج لحم بقري",
    "nameEn": "Ultimate Beef Mix Feteer",
    "category": "الفطير الحادق",
    "description": "تشيلي كون كارني، لحم بقري، باسترامي، سجق، طماطم، زيتون، جبنة رومي، جبنة موزاريلا، جبنة شيدر حمراء",
    "descriptionEn": "Chili con carne, minced beef, pastrami, sausage, tomatoes, olives, mixed cheeses",
    "price": 199,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "nameEn": "LADE (Large)",
        "price": 380
      },
      {
        "name": "لفافة",
        "nameEn": "Roll",
        "price": 199
      }
    ]
  },
  {
    "name": "فطير ناشفيل (جديد!)",
    "nameEn": "Nashville Hot Chicken Feteer (NEW!)",
    "category": "الفطير الحادق",
    "description": "منتج جديد! دجاج مقلي، جبنة موزاريلا، جبنة شيدر، جبنة رومي، طماطم، هالبينو، زيت ناشفيل",
    "descriptionEn": "NEW! Fried chicken, mozzarella, cheddar, Roumy cheese, tomatoes, jalapeños, Nashville hot oil",
    "price": 349,
    "image": "FETEER-GOURMET.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "nameEn": "LADE (Large)",
        "price": 349
      }
    ]
  },
  {
    "name": "فطير كاسترد السكر",
    "nameEn": "Sugar & Custard Sweet Feteer",
    "category": "الفطير الحلو",
    "description": "كاسترد السكر، حليب، سكر بودرة",
    "descriptionEn": "Traditional sweet feteer with creamy custard, milk, and powdered sugar",
    "price": 120,
    "image": "SWEET-FETEER-.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "nameEn": "LADE (Large)",
        "price": 120
      }
    ]
  },
  {
    "name": "فطير نوتيلا من مصنع الشوكولاتة",
    "nameEn": "Chocolate Factory Nutella Feteer",
    "category": "الفطير الحلو",
    "description": "نوتيلا، بسكويت كيندر، شوكولاتة بيضاء، كاسترد، مكسرات مشكلة",
    "descriptionEn": "Nutella, Kinder biscuits, white chocolate, custard, mixed nuts",
    "price": 385,
    "image": "SWEET-FETEER-.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "nameEn": "LADE (Large)",
        "price": 385
      }
    ]
  },
  {
    "name": "فطير كنافة بالفستق",
    "nameEn": "Pistachio Kunafa Feteer",
    "category": "الفطير الحلو",
    "description": "فستق، نوتيلا، سكر بودرة، صلصة الشوكولاتة البيضاء",
    "descriptionEn": "Crispy kunafa, pistachio spread, Nutella, powdered sugar, white chocolate sauce",
    "price": 385,
    "image": "SWEET-FETEER-.jpg",
    "featured": true,
    "options": [
      {
        "name": "LADE (كبير)",
        "nameEn": "LADE (Large)",
        "price": 385
      }
    ]
  },
  {
    "name": "فطير كريمة لوتس",
    "nameEn": "Lotus Biscoff Cream Feteer",
    "category": "الفطير الحلو",
    "description": "كريمة لوتس، كاسترد، بسكويت لوتس",
    "descriptionEn": "Lotus Biscoff spread, rich custard, crushed Lotus biscuits",
    "price": 385,
    "image": "SWEET-FETEER-.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "nameEn": "LADE (Large)",
        "price": 385
      }
    ]
  },
  {
    "name": "فطير حلوى السكالانس",
    "nameEn": "Sakalans Cream & Honey Feteer",
    "category": "الفطير الحلو",
    "description": "كريمة القشدة، عسل، حلاوة",
    "descriptionEn": "Fresh clotted cream (Qishta), pure honey, and halawa",
    "price": 189,
    "image": "SWEET-FETEER-.jpg",
    "options": [
      {
        "name": "LADE (كبير)",
        "nameEn": "LADE (Large)",
        "price": 189
      }
    ]
  },
  {
    "name": "دجاج بابلو (عادي أو حار)",
    "nameEn": "Pablo Crispy Chicken",
    "category": "الفرخة",
    "description": "دجاج مقلي، مخلل، خس، طماطم، جبن، صلصة إل بوليتو (+70 ج للوجبة المجمعة)",
    "descriptionEn": "Crispy fried chicken, pickles, lettuce, tomato, cheese, El Pollito sauce (+70 EGP for Combo)",
    "price": 199,
    "image": "Pablo-Chicken.jpg",
    "options": [
      {
        "name": "S (عادي)",
        "nameEn": "Single - Original",
        "price": 199
      },
      {
        "name": "S (حار)",
        "nameEn": "Single - Spicy",
        "price": 199
      },
      {
        "name": "D (عادي)",
        "nameEn": "Double - Original",
        "price": 249
      },
      {
        "name": "D (حار)",
        "nameEn": "Double - Spicy",
        "price": 249
      },
      {
        "name": "S + وجبة مجمعة",
        "nameEn": "Single + Combo",
        "price": 269
      },
      {
        "name": "D + وجبة مجمعة",
        "nameEn": "Double + Combo",
        "price": 319
      }
    ]
  },
  {
    "name": "دجاج بابلو بلو",
    "nameEn": "Pablo Cordon Bleu Chicken",
    "category": "الفرخة",
    "description": "كوردون بلو، خس، مخلل، طماطم، خردل بالعسل",
    "descriptionEn": "Crispy cordon bleu chicken, lettuce, pickles, tomato, honey mustard",
    "price": 175,
    "image": "New-Items7-Small.jpg",
    "options": [
      {
        "name": "ساندوتش فقط",
        "nameEn": "Sandwich Only",
        "price": 175
      },
      {
        "name": "وجبة مجمعة (+70 ج)",
        "nameEn": "Combo Meal (+70 EGP)",
        "price": 245
      }
    ]
  },
  {
    "name": "دجاج بافلو",
    "nameEn": "Buffalo Fried Chicken",
    "category": "الفرخة",
    "description": "دجاج مقلي، مخلل، طماطم، شريحة جبن، صلصة بافلو، صلصة رانش أو صلصة الجبن الأزرق",
    "descriptionEn": "Fried chicken, pickles, tomato, cheese slice, buffalo sauce, ranch or blue cheese",
    "price": 210,
    "image": "Buffalo-Chicken.jpg",
    "options": [
      {
        "name": "S (رانش)",
        "nameEn": "Single (Ranch)",
        "price": 210
      },
      {
        "name": "S (جبن أزرق)",
        "nameEn": "Single (Blue Cheese)",
        "price": 210
      },
      {
        "name": "D (رانش)",
        "nameEn": "Double (Ranch)",
        "price": 269
      },
      {
        "name": "D (جبن أزرق)",
        "nameEn": "Double (Blue Cheese)",
        "price": 269
      },
      {
        "name": "S + وجبة مجمعة",
        "nameEn": "Single + Combo",
        "price": 280
      },
      {
        "name": "D + وجبة مجمعة",
        "nameEn": "Double + Combo",
        "price": 339
      }
    ]
  },
  {
    "name": "دجاج مقلي بالفطر مع مرق اللحم",
    "nameEn": "Gravy Mushroom Fried Chicken",
    "category": "الفرخة",
    "description": "فطر سوتيه، مخلل، شريحة جبن، صلصة الجبن مع مرق اللحم، صلصة إل بوليتو",
    "descriptionEn": "Sautéed mushrooms, pickles, cheese slice, gravy cheese sauce, El Pollito sauce",
    "price": 220,
    "image": "Gravy-Mushroom-1.jpg",
    "options": [
      {
        "name": "S",
        "nameEn": "Single (S)",
        "price": 220
      },
      {
        "name": "D",
        "nameEn": "Double (D)",
        "price": 285
      },
      {
        "name": "S + وجبة مجمعة",
        "nameEn": "Single + Combo",
        "price": 290
      },
      {
        "name": "D + وجبة مجمعة",
        "nameEn": "Double + Combo",
        "price": 355
      }
    ]
  },
  {
    "name": "دجاج صلصة رانش",
    "nameEn": "Turkey Ranch Fried Chicken",
    "category": "الفرخة",
    "description": "صلصة رانش، مخلل، خس، ديك رومي مدخن، بطاطا مقلية، جبن",
    "descriptionEn": "Creamy ranch, pickles, lettuce, smoked turkey, french fries, cheese",
    "price": 219,
    "image": "Ranch.jpg",
    "options": [
      {
        "name": "S",
        "nameEn": "Single (S)",
        "price": 219
      },
      {
        "name": "D",
        "nameEn": "Double (D)",
        "price": 289
      },
      {
        "name": "S + وجبة مجمعة",
        "nameEn": "Single + Combo",
        "price": 289
      },
      {
        "name": "D + وجبة مجمعة",
        "nameEn": "Double + Combo",
        "price": 359
      }
    ]
  },
  {
    "name": "دجاج مقلي بالجبنة",
    "nameEn": "Messy Cheese Fried Chicken",
    "category": "الفرخة",
    "description": "بطاطا مقلية، مخلل، خس، شريحة جبنة، صلصة بوليتو، صلصة الجبنة",
    "descriptionEn": "Crispy chicken, fries, pickles, lettuce, cheese slice, El Pollito & melted cheese sauce",
    "price": 215,
    "image": "Messy-Cheese.jpg",
    "options": [
      {
        "name": "S",
        "nameEn": "Single (S)",
        "price": 215
      },
      {
        "name": "D",
        "nameEn": "Double (D)",
        "price": 289
      },
      {
        "name": "S + وجبة مجمعة",
        "nameEn": "Single + Combo",
        "price": 285
      },
      {
        "name": "D + وجبة مجمعة",
        "nameEn": "Double + Combo",
        "price": 359
      }
    ]
  },
  {
    "name": "راب دجاج بابلو (عادي أو حار)",
    "nameEn": "Pablo Chicken Wrap",
    "category": "الفرخة",
    "description": "شرائح دجاج، ديك رومي مدخن، خس، مخلل خيار، صلصة بابلو، شريحة جبن (هالبينو وصلصة كومباك للنكهة الحارة)",
    "descriptionEn": "Chicken strips, smoked turkey, lettuce, pickles, Pablo sauce, cheese slice (Jalapeños & comeback sauce for spicy)",
    "price": 165,
    "image": "Pablo-Chicken-Wrap.jpg",
    "options": [
      {
        "name": "إبداعي (عادي)",
        "nameEn": "Original",
        "price": 165
      },
      {
        "name": "حار (هالبينو وكومباك)",
        "nameEn": "Spicy (Jalapeño & Comeback)",
        "price": 165
      },
      {
        "name": "وجبة مجمعة (+70 ج)",
        "nameEn": "Combo Meal (+70 EGP)",
        "price": 235
      }
    ]
  },
  {
    "name": "دقيق تورتيلا كاساديا",
    "nameEn": "Mexican Chicken Quesadilla",
    "category": "الفرخة",
    "description": "دقيق تورتيلا كاساديا، جبنة ميكس، بيكو دي جالو، صلصة دجاج مكسيكية",
    "descriptionEn": "Flour tortilla quesadilla with mixed cheese, pico de gallo, and Mexican chicken",
    "price": 245,
    "image": "Quesadilla.jpg"
  },
  {
    "name": "شرائح الدجاج (ستريبس)",
    "nameEn": "Crispy Chicken Strips Meal",
    "category": "الفرخة",
    "description": "شرائح دجاج، بطاطا مقلية، خبز، سلطة كول سلو",
    "descriptionEn": "Crispy chicken strips served with french fries, bun, and coleslaw",
    "price": 199,
    "image": "CHICKEN-STRIPS.jpg",
    "options": [
      {
        "name": "3 قطع + 1 صلصة",
        "nameEn": "3 Pcs + 1 Sauce",
        "price": 199
      },
      {
        "name": "6 قطع + 2 صلصة",
        "nameEn": "6 Pcs + 2 Sauces",
        "price": 345
      },
      {
        "name": "9 قطع + 3 صلصات",
        "nameEn": "9 Pcs + 3 Sauces",
        "price": 450
      }
    ]
  },
  {
    "name": "برجر كيدز",
    "nameEn": "Kids Beef Burger Meal",
    "category": "وجبة الأطفال",
    "description": "برجر لحم بقري، شريحة جبن، خس، طماطم، كاتشب، بطاطا مقلية، عصير",
    "descriptionEn": "Beef burger, cheese slice, lettuce, tomato, ketchup, french fries, juice",
    "price": 179,
    "image": "Burger-Kids.jpg"
  },
  {
    "name": "دجاج مقرمش للأطفال",
    "nameEn": "Kids Crispy Chicken Meal",
    "category": "وجبة الأطفال",
    "description": "دجاج مقرمش، شريحة جبن، خس، طماطم، كاتشب، بطاطا مقلية، عصير",
    "descriptionEn": "Crispy chicken, cheese slice, lettuce, tomato, ketchup, french fries, juice",
    "price": 170,
    "image": "Chicken-Kids.jpg"
  },
  {
    "name": "وجبة ستريبس للأطفال",
    "nameEn": "Kids Chicken Strips Meal",
    "category": "وجبة الأطفال",
    "description": "قطعتان من الستربس، قطعة خبز واحدة، بطاطس مقلية، عصير",
    "descriptionEn": "2 chicken strips, 1 bread bun, french fries, juice",
    "price": 179,
    "image": "Strips-Kids.jpg"
  },
  {
    "name": "روبيان ديناميت",
    "nameEn": "Dynamite Shrimp",
    "category": "المأكولات البحرية",
    "description": "روبيان مقلي، سلطة كول سلو حارة، كزبرة طازجة، صلصة ديناميت",
    "descriptionEn": "Crispy fried shrimp, spicy coleslaw, fresh cilantro, dynamite sauce",
    "price": 250,
    "image": "Bufflo-Shrimp.jpg"
  },
  {
    "name": "الفطائر (بان كيك)",
    "nameEn": "Fluffy Pancakes",
    "category": "الحلويات والمشروبات",
    "description": "نوتيلا أو زهرة اللوتس",
    "descriptionEn": "Soft pancakes topped with Nutella or Lotus Biscoff",
    "price": 85,
    "image": "Pancakes.jpg",
    "options": [
      {
        "name": "نوتيلا",
        "nameEn": "Nutella",
        "price": 85
      },
      {
        "name": "زهرة اللوتس",
        "nameEn": "Lotus Biscoff",
        "price": 120
      }
    ]
  },
  {
    "name": "جيم بوي",
    "nameEn": "Gameboy Dessert",
    "category": "الحلويات والمشروبات",
    "description": "آيس كريم، نوتيلا، لوتس بالبندق، بسكويت اللوتس",
    "descriptionEn": "Ice cream, Nutella, hazelnut Lotus spread, Lotus biscuits",
    "price": 175,
    "image": "Gameboy.jpg"
  },
  {
    "name": "بودنغ الأرز",
    "nameEn": "Creamy Rice Pudding",
    "category": "الحلويات والمشروبات",
    "description": "أرز باللبن كريمي",
    "descriptionEn": "Rich traditional creamy rice pudding",
    "price": 45,
    "image": ""
  },
  {
    "name": "آيس كريم (كوب)",
    "nameEn": "Ice Cream Cup",
    "category": "الحلويات والمشروبات",
    "description": "بوظة / آيس كريم",
    "descriptionEn": "Scooped ice cream cup",
    "price": 45,
    "image": ""
  },
  {
    "name": "إسبريسو مفرد",
    "nameEn": "Single Espresso",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "descriptionEn": "Hot Coffee",
    "price": 34,
    "image": ""
  },
  {
    "name": "إسبريسو مزدوج",
    "nameEn": "Double Espresso",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "descriptionEn": "Hot Coffee",
    "price": 49,
    "image": ""
  },
  {
    "name": "إسبريسو ماكياتو",
    "nameEn": "Espresso Macchiato",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "descriptionEn": "Hot Coffee",
    "price": 40,
    "image": ""
  },
  {
    "name": "كافيه لاتيه",
    "nameEn": "Caffè Latte",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "descriptionEn": "Hot Coffee",
    "price": 75,
    "image": ""
  },
  {
    "name": "كابتشينو",
    "nameEn": "Cappuccino",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "descriptionEn": "Hot Coffee",
    "price": 75,
    "image": ""
  },
  {
    "name": "فلات وايت",
    "nameEn": "Flat White",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "descriptionEn": "Hot Coffee",
    "price": 75,
    "image": ""
  },
  {
    "name": "مقهى موكا",
    "nameEn": "Caffè Mocha",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "descriptionEn": "Hot Coffee",
    "price": 75,
    "image": ""
  },
  {
    "name": "لاتيه إسباني",
    "nameEn": "Hot Spanish Latte",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "descriptionEn": "Hot Coffee",
    "price": 85,
    "image": ""
  },
  {
    "name": "لاتيه اللوتس",
    "nameEn": "Hot Lotus Latte",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "descriptionEn": "Hot Coffee",
    "price": 90,
    "image": ""
  },
  {
    "name": "لاتيه أوريو",
    "nameEn": "Hot Oreo Latte",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "descriptionEn": "Hot Coffee",
    "price": 85,
    "image": ""
  },
  {
    "name": "باونتي لاتيه",
    "nameEn": "Hot Bounty Latte",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "descriptionEn": "Hot Coffee",
    "price": 85,
    "image": ""
  },
  {
    "name": "لاتيه الفستق",
    "nameEn": "Hot Pistachio Latte",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "descriptionEn": "Hot Coffee",
    "price": 90,
    "image": ""
  },
  {
    "name": "أمريكانو",
    "nameEn": "Americano",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "descriptionEn": "Hot Coffee",
    "price": 60,
    "image": ""
  },
  {
    "name": "القهوة الفرنسية",
    "nameEn": "French Coffee",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "descriptionEn": "Hot Coffee",
    "price": 55,
    "image": ""
  },
  {
    "name": "القهوة التركية",
    "nameEn": "Turkish Coffee",
    "category": "الحلويات والمشروبات",
    "description": "قهوة تركية ساخنة",
    "descriptionEn": "Authentic Turkish Coffee",
    "price": 30,
    "image": "",
    "options": [
      {
        "name": "صغيرة",
        "nameEn": "Single",
        "price": 30
      },
      {
        "name": "دبل (D)",
        "nameEn": "Double (D)",
        "price": 45
      }
    ]
  },
  {
    "name": "نسكافيه",
    "nameEn": "Nescafé",
    "category": "الحلويات والمشروبات",
    "description": "قهوة ساخنة",
    "descriptionEn": "Hot Coffee",
    "price": 70,
    "image": ""
  },
  {
    "name": "شكولاته ساخنة",
    "nameEn": "Hot Chocolate",
    "category": "الحلويات والمشروبات",
    "description": "مشروب ساخن",
    "descriptionEn": "Hot Drink",
    "price": 70,
    "image": ""
  },
  {
    "name": "شاي",
    "nameEn": "Classic Tea",
    "category": "الحلويات والمشروبات",
    "description": "مشروب ساخن",
    "descriptionEn": "Hot Tea",
    "price": 30,
    "image": ""
  },
  {
    "name": "الشاي الأخضر",
    "nameEn": "Green Tea",
    "category": "الحلويات والمشروبات",
    "description": "مشروب ساخن",
    "descriptionEn": "Hot Green Tea",
    "price": 30,
    "image": ""
  },
  {
    "name": "شاي منكه",
    "nameEn": "Flavored Tea",
    "category": "الحلويات والمشروبات",
    "description": "مشروب ساخن",
    "descriptionEn": "Hot Flavored Tea",
    "price": 35,
    "image": ""
  },
  {
    "name": "القهوة المثلجة",
    "nameEn": "Iced Coffee",
    "category": "الحلويات والمشروبات",
    "description": "قهوة مثلجة",
    "descriptionEn": "Iced Coffee",
    "price": 89,
    "image": ""
  },
  {
    "name": "لاتيه مثلج",
    "nameEn": "Iced Latte",
    "category": "الحلويات والمشروبات",
    "description": "قهوة مثلجة",
    "descriptionEn": "Iced Coffee",
    "price": 89,
    "image": ""
  },
  {
    "name": "موكا مثلجة",
    "nameEn": "Iced Mocha",
    "category": "الحلويات والمشروبات",
    "description": "قهوة مثلجة",
    "descriptionEn": "Iced Coffee",
    "price": 89,
    "image": ""
  },
  {
    "name": "لاتيه إسباني مثلج",
    "nameEn": "Iced Spanish Latte",
    "category": "الحلويات والمشروبات",
    "description": "قهوة مثلجة",
    "descriptionEn": "Iced Coffee",
    "price": 95,
    "image": ""
  },
  {
    "name": "باونتي لاتيه مثلج",
    "nameEn": "Iced Bounty Latte",
    "category": "الحلويات والمشروبات",
    "description": "قهوة مثلجة",
    "descriptionEn": "Iced Coffee",
    "price": 95,
    "image": ""
  },
  {
    "name": "لاتيه أوريو مثلج",
    "nameEn": "Iced Oreo Latte",
    "category": "الحلويات والمشروبات",
    "description": "قهوة مثلجة",
    "descriptionEn": "Iced Coffee",
    "price": 99,
    "image": ""
  },
  {
    "name": "لاتيه اللوتس مثلج",
    "nameEn": "Iced Lotus Latte",
    "category": "الحلويات والمشروبات",
    "description": "قهوة مثلجة",
    "descriptionEn": "Iced Coffee",
    "price": 99,
    "image": ""
  },
  {
    "name": "لاتيه الفستق مثلج",
    "nameEn": "Iced Pistachio Latte",
    "category": "الحلويات والمشروبات",
    "description": "قهوة مثلجة",
    "descriptionEn": "Iced Coffee",
    "price": 110,
    "image": ""
  },
  {
    "name": "شاي مثلج",
    "nameEn": "Classic Iced Tea",
    "category": "الحلويات والمشروبات",
    "description": "شاي مثلج",
    "descriptionEn": "Iced Tea",
    "price": 45,
    "image": ""
  },
  {
    "name": "شاي مثلج ليمون",
    "nameEn": "Lemon Iced Tea",
    "category": "الحلويات والمشروبات",
    "description": "شاي مثلج",
    "descriptionEn": "Iced Tea",
    "price": 45,
    "image": ""
  },
  {
    "name": "شاي مثلج عاطفة (باشن)",
    "nameEn": "Passion Fruit Iced Tea",
    "category": "الحلويات والمشروبات",
    "description": "شاي مثلج",
    "descriptionEn": "Iced Tea",
    "price": 55,
    "image": ""
  },
  {
    "name": "شاي مثلج توت العُليق",
    "nameEn": "Raspberry Iced Tea",
    "category": "الحلويات والمشروبات",
    "description": "شاي مثلج",
    "descriptionEn": "Iced Tea",
    "price": 55,
    "image": ""
  },
  {
    "name": "شاي مثلج خَوخ",
    "nameEn": "Peach Iced Tea",
    "category": "الحلويات والمشروبات",
    "description": "شاي مثلج",
    "descriptionEn": "Iced Tea",
    "price": 55,
    "image": ""
  },
  {
    "name": "ميلك شيك الفانيليا",
    "nameEn": "Vanilla Milkshake",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم فانيليا، كريمة مخفوقة، رشات ملونة",
    "descriptionEn": "Milk, vanilla ice cream, whipped cream, sprinkles",
    "price": 85,
    "image": ""
  },
  {
    "name": "ميلك شيك الفراولة",
    "nameEn": "Strawberry Milkshake",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم فانيليا، كريمة مخفوقة، رشات ملونة",
    "descriptionEn": "Milk, vanilla ice cream, strawberry, whipped cream, sprinkles",
    "price": 85,
    "image": ""
  },
  {
    "name": "ميلك شيك الكراميل المملح",
    "nameEn": "Salted Caramel Milkshake",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم فانيليا، كريمة مخفوقة، رشات ملونة",
    "descriptionEn": "Milk, vanilla ice cream, salted caramel, whipped cream, sprinkles",
    "price": 99,
    "image": ""
  },
  {
    "name": "مانجو شيك",
    "nameEn": "Mango Milkshake",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم فانيليا، كريمة مخفوقة، رشات ملونة",
    "descriptionEn": "Milk, vanilla ice cream, mango, whipped cream, sprinkles",
    "price": 85,
    "image": ""
  },
  {
    "name": "ميلك شيك أوريو",
    "nameEn": "Oreo Milkshake",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم فانيليا، كريمة مخفوقة، صلصة شوكولاتة، رشات ملونة",
    "descriptionEn": "Milk, vanilla ice cream, Oreo, whipped cream, chocolate sauce, sprinkles",
    "price": 90,
    "image": ""
  },
  {
    "name": "ميلك شيك الشوكولاتة",
    "nameEn": "Chocolate Milkshake",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم شوكولاتة، كريمة مخفوقة، صلصة شوكولاتة، رشات ملونة",
    "descriptionEn": "Milk, chocolate ice cream, whipped cream, chocolate sauce, sprinkles",
    "price": 85,
    "image": ""
  },
  {
    "name": "مانجو توينكيز",
    "nameEn": "Mango Twinkies Shake",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم فانيليا، كريمة مخفوقة، حبيبات سكر ملونة، توينكيز",
    "descriptionEn": "Milk, vanilla ice cream, mango, Twinkies, whipped cream, sprinkles",
    "price": 99,
    "image": ""
  },
  {
    "name": "ميلك شيك توينكيز",
    "nameEn": "Twinkies Milkshake",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم فانيليا، كريمة مخفوقة، رشات ملونة",
    "descriptionEn": "Milk, vanilla ice cream, Twinkies, whipped cream, sprinkles",
    "price": 99,
    "image": ""
  },
  {
    "name": "لوتس شيك",
    "nameEn": "Lotus Biscoff Shake",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم فانيليا، كريمة مخفوقة، رشات ملونة",
    "descriptionEn": "Milk, vanilla ice cream, Lotus Biscoff, whipped cream, sprinkles",
    "price": 135,
    "image": ""
  },
  {
    "name": "ميلك شيك سنيكرز",
    "nameEn": "Snickers Milkshake",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم فانيليا، كريمة مخفوقة، رشات ملونة",
    "descriptionEn": "Milk, vanilla ice cream, Snickers, whipped cream, sprinkles",
    "price": 125,
    "image": ""
  },
  {
    "name": "ميلك شيك الفستق",
    "nameEn": "Pistachio Milkshake",
    "category": "الحلويات والمشروبات",
    "description": "حليب، آيس كريم فانيليا، كريمة مخفوقة، رشات ملونة",
    "descriptionEn": "Milk, vanilla ice cream, pistachio, whipped cream, sprinkles",
    "price": 110,
    "image": ""
  },
  {
    "name": "فرابيه كلاسيكي",
    "nameEn": "Classic Frappé",
    "category": "الحلويات والمشروبات",
    "description": "فرابيه مثلج",
    "descriptionEn": "Blended iced frappé",
    "price": 65,
    "image": ""
  },
  {
    "name": "موكا فرابيه",
    "nameEn": "Mocha Frappé",
    "category": "الحلويات والمشروبات",
    "description": "فرابيه مثلج",
    "descriptionEn": "Blended mocha frappé",
    "price": 75,
    "image": ""
  },
  {
    "name": "فرابيه الكراميل",
    "nameEn": "Caramel Frappé",
    "category": "الحلويات والمشروبات",
    "description": "فرابيه مثلج",
    "descriptionEn": "Blended caramel frappé",
    "price": 75,
    "image": ""
  },
  {
    "name": "فرابتشينو الفستق",
    "nameEn": "Pistachio Frappuccino",
    "category": "الحلويات والمشروبات",
    "description": "فرابيه مثلج",
    "descriptionEn": "Blended pistachio frappuccino",
    "price": 75,
    "image": ""
  },
  {
    "name": "موهيتو كلاسيك",
    "nameEn": "Classic Mojito",
    "category": "الحلويات والمشروبات",
    "description": "موهيتو منعش",
    "descriptionEn": "Refreshing mint & lime mojito",
    "price": 75,
    "image": ""
  },
  {
    "name": "موهيتو باشون",
    "nameEn": "Passion Fruit Mojito",
    "category": "الحلويات والمشروبات",
    "description": "موهيتو منعش",
    "descriptionEn": "Refreshing passion fruit mojito",
    "price": 80,
    "image": ""
  },
  {
    "name": "موهيتو بالرمان",
    "nameEn": "Pomegranate Mojito",
    "category": "الحلويات والمشروبات",
    "description": "موهيتو منعش",
    "descriptionEn": "Refreshing pomegranate mojito",
    "price": 95,
    "image": ""
  },
  {
    "name": "موهيتو مانجو",
    "nameEn": "Mango Mojito",
    "category": "الحلويات والمشروبات",
    "description": "موهيتو منعش",
    "descriptionEn": "Refreshing mango mojito",
    "price": 85,
    "image": ""
  },
  {
    "name": "موهيتو البطيخ",
    "nameEn": "Watermelon Mojito",
    "category": "الحلويات والمشروبات",
    "description": "موهيتو منعش",
    "descriptionEn": "Refreshing watermelon mojito",
    "price": 85,
    "image": ""
  },
  {
    "name": "موهيتو فراولة",
    "nameEn": "Strawberry Mojito",
    "category": "الحلويات والمشروبات",
    "description": "موهيتو منعش",
    "descriptionEn": "Refreshing strawberry mojito",
    "price": 80,
    "image": ""
  },
  {
    "name": "موهيتو التوت المشكل",
    "nameEn": "Mixed Berry Mojito",
    "category": "الحلويات والمشروبات",
    "description": "موهيتو منعش",
    "descriptionEn": "Refreshing mixed berry mojito",
    "price": 80,
    "image": ""
  },
  {
    "name": "موجيتو إلكتريك",
    "nameEn": "Electric Blue Mojito",
    "category": "الحلويات والمشروبات",
    "description": "موهيتو منعش",
    "descriptionEn": "Refreshing electric mojito",
    "price": 85,
    "image": ""
  },
  {
    "name": "موهيتو بالكرز",
    "nameEn": "Cherry Mojito",
    "category": "الحلويات والمشروبات",
    "description": "موهيتو منعش",
    "descriptionEn": "Refreshing cherry mojito",
    "price": 85,
    "image": ""
  },
  {
    "name": "موهيتو كيوي",
    "nameEn": "Kiwi Mojito",
    "category": "الحلويات والمشروبات",
    "description": "موهيتو منعش",
    "descriptionEn": "Refreshing kiwi mojito",
    "price": 85,
    "image": ""
  },
  {
    "name": "مياه داساني الصغيرة",
    "nameEn": "Dasani Water (Small)",
    "category": "الحلويات والمشروبات",
    "description": "مياه معدنية",
    "descriptionEn": "Bottled mineral water",
    "price": 20,
    "image": ""
  },
  {
    "name": "كوكا كولا",
    "nameEn": "Coca-Cola",
    "category": "الحلويات والمشروبات",
    "description": "مشروب غازي",
    "descriptionEn": "Soft drink",
    "price": 45,
    "image": ""
  },
  {
    "name": "كوكاكولا زيرو",
    "nameEn": "Coca-Cola Zero",
    "category": "الحلويات والمشروبات",
    "description": "مشروب غازي",
    "descriptionEn": "Zero sugar soft drink",
    "price": 45,
    "image": ""
  },
  {
    "name": "شبح (سبرايت)",
    "nameEn": "Sprite",
    "category": "الحلويات والمشروبات",
    "description": "مشروب غازي",
    "descriptionEn": "Lemon-lime soft drink",
    "price": 45,
    "image": ""
  },
  {
    "name": "سبرايت زيرو",
    "nameEn": "Sprite Zero",
    "category": "الحلويات والمشروبات",
    "description": "مشروب غازي",
    "descriptionEn": "Zero sugar soft drink",
    "price": 45,
    "image": ""
  },
  {
    "name": "فانتا",
    "nameEn": "Fanta",
    "category": "الحلويات والمشروبات",
    "description": "مشروب غازي",
    "descriptionEn": "Orange soft drink",
    "price": 45,
    "image": ""
  },
  {
    "name": "شويبس جولد (أناناس، خوخ)",
    "nameEn": "Schweppes Gold (Pineapple / Peach)",
    "category": "الحلويات والمشروبات",
    "description": "مشروب غازي",
    "descriptionEn": "Sparkling fruit drink",
    "price": 45,
    "image": ""
  },
  {
    "name": "بطيخ مثلج",
    "nameEn": "Iced Watermelon Drink",
    "category": "الحلويات والمشروبات",
    "description": "مشروب مثلج",
    "descriptionEn": "Chilled watermelon drink",
    "price": 49,
    "image": ""
  },
  {
    "name": "آلة المشروبات الغازية",
    "nameEn": "Fountain Soda",
    "category": "الحلويات والمشروبات",
    "description": "مشروب غازي",
    "descriptionEn": "Fountain soft drink",
    "price": 35,
    "image": ""
  },
  {
    "name": "بيناكولادا",
    "nameEn": "Piña Colada",
    "category": "الحلويات والمشروبات",
    "description": "مشروب مثلج",
    "descriptionEn": "Chilled pineapple & coconut drink",
    "price": 49,
    "image": ""
  },
  {
    "name": "توت مثلج",
    "nameEn": "Iced Berry Drink",
    "category": "الحلويات والمشروبات",
    "description": "مشروب مثلج",
    "descriptionEn": "Chilled berry drink",
    "price": 49,
    "image": ""
  },
  {
    "name": "التوت المشكل",
    "nameEn": "Mixed Berries Drink",
    "category": "الحلويات والمشروبات",
    "description": "مشروب مثلج",
    "descriptionEn": "Chilled mixed berries drink",
    "price": 49,
    "image": ""
  },
  {
    "name": "مشروب الطاقة ريد بول",
    "nameEn": "Red Bull Energy Drink",
    "category": "الحلويات والمشروبات",
    "description": "مشروب طاقة",
    "descriptionEn": "Energy drink",
    "price": 100,
    "image": ""
  },
  {
    "name": "ريد بول خالي من السكر",
    "nameEn": "Red Bull Sugarfree",
    "category": "الحلويات والمشروبات",
    "description": "مشروب طاقة",
    "descriptionEn": "Sugarfree energy drink",
    "price": 100,
    "image": ""
  },
  {
    "name": "ريد بول الإصدار الأبيض",
    "nameEn": "Red Bull White Edition",
    "category": "الحلويات والمشروبات",
    "description": "مشروب طاقة",
    "descriptionEn": "Coconut berry energy drink",
    "price": 100,
    "image": ""
  },
  {
    "name": "شاورما فتاح دجاج",
    "nameEn": "Chicken Shawarma Fattah",
    "category": "الشاورما",
    "description": "أرز بالأعشاب، خبز محمص، مخلل، صلصة (ثوم / ثوم حار)",
    "descriptionEn": "Chicken shawarma over herbed rice, toasted bread, pickles, regular or spicy garlic sauce",
    "price": 179,
    "image": "Shawarma-Fattah-.jpg"
  },
  {
    "name": "شاورما فتة لحم بقري",
    "nameEn": "Beef Shawarma Fattah",
    "category": "الشاورما",
    "description": "أرز بالأعشاب، خبز محمص، مخلل، صلصة طحينة",
    "descriptionEn": "Beef shawarma over herbed rice, toasted bread, pickles, tahini sauce",
    "price": 219,
    "image": "Shawarma-Fattah2-.jpg"
  },
  {
    "name": "خبز صاج مع شاورما دجاج (جديد!)",
    "nameEn": "Chicken Shawarma Saj Wrap (NEW!)",
    "category": "الشاورما",
    "description": "منتج جديد! شاورما دجاج، بطاطا مقلية، صلصة ثوم، مخلل",
    "descriptionEn": "NEW! Chicken shawarma wrapped in saj bread, french fries, garlic sauce, pickles",
    "price": 169,
    "image": "Chicken-Shawarma.jpg"
  },
  {
    "name": "شاورما لحم بقري صاج (جديد!)",
    "nameEn": "Beef Shawarma Saj Wrap (NEW!)",
    "category": "الشاورما",
    "description": "منتج جديد! خبز صاج، شاورما لحم بقري، بطاطا مقلية، صلصة طحينة، مخلل",
    "descriptionEn": "NEW! Beef shawarma wrapped in saj bread, french fries, tahini sauce, pickles",
    "price": 189,
    "image": "Beef-Shawarma-Rocket.jpg"
  },
  {
    "name": "شاورما كعكة",
    "nameEn": "Shawarma Bun Sandwich",
    "category": "الشاورما",
    "description": "شاورما دجاج أو لحم في خبز كعكة",
    "descriptionEn": "Chicken or beef shawarma in a soft bun",
    "price": 69,
    "image": "Chicken-Shawarma-Bun.jpg",
    "options": [
      {
        "name": "فرخة",
        "nameEn": "Chicken",
        "price": 69
      },
      {
        "name": "لحم",
        "nameEn": "Beef",
        "price": 79
      }
    ]
  },
  {
    "name": "شاورما فيينا",
    "nameEn": "Shawarma Vienna Sandwich",
    "category": "الشاورما",
    "description": "شاورما دجاج أو لحم في خبز فيينا",
    "descriptionEn": "Chicken or beef shawarma in Vienna bread",
    "price": 99,
    "image": "Chicken-Shawarma.jpg",
    "options": [
      {
        "name": "فرخة",
        "nameEn": "Chicken",
        "price": 99
      },
      {
        "name": "لحم",
        "nameEn": "Beef",
        "price": 139
      }
    ]
  },
  {
    "name": "شاورما بريوش",
    "nameEn": "Shawarma Brioche Sandwich",
    "category": "الشاورما",
    "description": "شاورما دجاج أو لحم في خبز بريوش",
    "descriptionEn": "Chicken or beef shawarma in buttery brioche bread",
    "price": 129,
    "image": "Chicken-Shawarma-Bun.jpg",
    "options": [
      {
        "name": "فرخة",
        "nameEn": "Chicken",
        "price": 129
      },
      {
        "name": "لحم",
        "nameEn": "Beef",
        "price": 155
      }
    ]
  },
  {
    "name": "شاورما صاروخ",
    "nameEn": "Shawarma Rocket Wrap",
    "category": "الشاورما",
    "description": "شاورما دجاج أو لحم صاروخ",
    "descriptionEn": "Large rolled rocket shawarma wrap (Chicken or Beef)",
    "price": 139,
    "image": "Beef-Shawarma-Rocket.jpg",
    "options": [
      {
        "name": "فرخة",
        "nameEn": "Chicken",
        "price": 139
      },
      {
        "name": "لحم",
        "nameEn": "Beef",
        "price": 159
      }
    ]
  },
  {
    "name": "لفائف البطاطس المقلية",
    "nameEn": "French Fries Roll (Fasting)",
    "category": "سيامي",
    "description": "وجبة صيامي خفيفة",
    "descriptionEn": "Crispy french fries wrap (Vegan/Fasting)",
    "price": 59,
    "image": ""
  },
  {
    "name": "شاورما فتاح (سيامي)",
    "nameEn": "Vegan Shawarma Fattah",
    "category": "سيامي",
    "description": "فتة صيامي نباتية",
    "descriptionEn": "Plant-based shawarma fattah over herbed rice",
    "price": 75,
    "image": ""
  },
  {
    "name": "بيني أرابياتا",
    "nameEn": "Penne Arrabbiata",
    "category": "سيامي",
    "description": "مكرونة بيني بصلصة الطماطم الحارة",
    "descriptionEn": "Penne pasta in spicy tomato arrabbiata sauce",
    "price": 59,
    "image": ""
  },
  {
    "name": "مهرجان الخضار",
    "nameEn": "Veggie Festival Platter",
    "category": "سيامي",
    "description": "تشكيلة خضروات متبلة ومشوية",
    "descriptionEn": "Assorted seasoned grilled vegetables",
    "price": 125,
    "image": ""
  },
  {
    "name": "بطاطا مقلية وساندويتش شاورما",
    "nameEn": "Vegan Shawarma & Fries",
    "category": "سيامي",
    "description": "ساندوتش صيامي مع بطاطا مقلية",
    "descriptionEn": "Plant-based shawarma sandwich with french fries",
    "price": 65,
    "image": ""
  },
  {
    "name": "قطع الموزاريلا (سيامي)",
    "nameEn": "Fasting Mozzarella Bites",
    "category": "سيامي",
    "description": "قطع مقرمشة صيامي",
    "descriptionEn": "Crispy vegan mozzarella-style bites",
    "price": 95,
    "image": ""
  }
];
