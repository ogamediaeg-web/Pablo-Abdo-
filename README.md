# Pablo & Abdo - Electronic QR Menu & Admin Dashboard

مشروع منيو إلكتروني تفاعلي مربوط بـ **Firebase (Firestore + Authentication)** وجاهز للرفع مباشرة على **GitHub Pages**.

## محتويات الملفات
- `index.html` + `style.css` + `app.js`: صفحة المنيو للعملاء (تصفية بالأقسام، سلة طلبات، إرسال الطلب بالكامل والإجمالي عبر واتساب، أزرار طلب ويتر وطلب الحساب).
- `admin.html` + `admin.css` + `admin.js`: لوحة التحكم للأدمن (تسجيل الدخول، إضافة/تعديل/حذف الأصناف، تعديل رقم الواتساب واسم المكان، استقبال إشعارات طلبات الترابيزات لحظياً).
- `firebase-config.js`: إعدادات الربط بمشروع `pablo-and-abdo`.
- `firestore.rules`: قواعد الأمان لقاعدة بيانات Firestore.

## خطوات التشغيل السريعة
1. **رفع الملفات على GitHub:**
   - ارفعي جميع الملفات الموجودة داخل المجلد (وليس المجلد نفسه) إلى المستودع (Repository) على GitHub.
   - فعّلي **GitHub Pages** من `Settings > Pages` على فرع `main`.
2. **تفعيل تسجيل الدخول في Firebase:**
   - افتحي Firebase Console لمشروع `pablo-and-abdo`.
   - اذهبي إلى **Authentication > Sign-in method** وفعّلي **Email/Password**.
   - من تبويب **Users** أضيفي المستخدم:
     - **Email:** `admin@b.com`
     - **Password:** `asd@123`
3. **إنشاء قاعدة البيانات وقواعد الأمان:**
   - اذهبي إلى **Firestore Database** واضغطي **Create database**.
   - في تبويب **Rules** انسخي محتوى ملف `firestore.rules` واضغطي **Publish**.
4. **الدخول للوحة التحكم:**
   - افتحي رابط `admin.html` وسجلي الدخول، ثم أضيفي رقم الواتساب والأصناف من لوحة التحكم.

---
تصميم وتطوير **manar adel**
