# بابلو&عبده (Pablo & Abdo) - نظام المنيو الإلكتروني (قالب Oga NeXxt)

## هيكل المشروع
- `index.html`: واجهة المنيو للعميل بنظام الأكورديون (متجاوبة + PWA + طلب عبر واتساب).
- `admin.html`: لوحة التحكم المحمية (إدارة الأصناف، الأقسام، العروض، رفع وضغط الصور).
- `js/firebase-config.js`: إعدادات الربط مع Firebase (`pablo-and-abdo`).
- `js/menu-data.js`: بيانات المنيو الأساسية (17 قسمًا كاملًا).
- `js/image-compressor.js`: ضغط الصور وتحويلها إلى WebP قبل الرفع إلى Firebase Storage.
- `js/whatsapp-builder.js`: تنسيق رسالة الطلب عبر واتساب.
- `images/`: ضع هنا الصور الأساسية للأصناف بنفس الأسماء المحددة في `js/menu-data.js` (مثل `logo.png`, `caesar-salad.png`, إلخ).

## خطوات التشغيل والنشر على GitHub Pages / Cloudflare Pages
1. تأكد من تفعيل **Authentication (Email/Password)** في Firebase وإضافة الحساب `admin@b.com`.
2. تأكد من تفعيل **Firestore Database** و **Storage** وضبط قواعد الأمان (`allow read: if true; allow write: if request.auth != null;`).
3. ارفع محتويات الملف المضغوط إلى مستودع GitHub أو Cloudflare Pages.
4. افتح `admin.html` وسجل الدخول ثم اضغط على زر **"رفع البيانات الأساسية لـ Firebase"** لتهيئة قاعدة البيانات بضغطة زر.
