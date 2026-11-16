# Creative Plus - موقع وكالة التسويق والسوشال ميديا

موقع متكامل لوكالة تسويق وإدارة سوشال ميديا باستخدام Next.js و React و Tailwind CSS.

## رابط الموقع

[https://creative-dttddsgjj-hossin-jomms-projects.vercel.app](https://creative-dttddsgjj-hossin-jomms-projects.vercel.app)

## المميزات

### الواجهة العامة
- 🏠 صفحة رئيسية جذابة مع بانر تفاعلي
- 📖 قسم "عن الشركة" مع الرؤية والأهداف
- 🛠️ قسم الخدمات مع بطاقات تفاعلية
- ⭐ قسم "لماذا نحن" مع المميزات والإحصائيات
- 🎨 معرض أعمال مع إمكانية التصفية والعرض في Lightbox
- 📞 قسم التواصل مع نموذج اتصال
- 💬 أيقونة واتساب عائمة للتواصل المباشر
- 📱 تصميم متجاوب بالكامل
- ✨ أنيميشن سلس باستخدام Framer Motion

### لوحة الإدارة
- 🔐 نظام تسجيل دخول آمن
- 📊 لوحة تحكم مع إحصائيات شاملة
- ➕ إضافة أعمال جديدة للمعرض
- ✏️ تعديل الأعمال الموجودة
- 🗑️ حذف الأعمال
- 🖼️ دعم الصور والفيديوهات
- 📱 واجهة متجاوبة وسهلة الاستخدام

## التقنيات المستخدمة

- **Next.js 14** - إطار عمل React مع App Router
- **React 18** - مكتبة واجهة المستخدم
- **TypeScript** - للكتابة الآمنة
- **Tailwind CSS** - للتصميم السريع والمتجاوب
- **Framer Motion** - للأنيميشن والحركات
- **Lucide React** - مكتبة الأيقونات
- **JWT** - للمصادقة الآمنة
- **bcryptjs** - لتشفير كلمات المرور

## التثبيت والتشغيل

### المتطلبات
- Node.js 18+ 
- npm أو yarn

### خطوات التثبيت

1. **استنساخ المشروع**
```bash
git clone https://github.com/hossin-jomm/Creative.git
cd Creative
```

## النشر على Vercel

يمكن نشر المشروع بسهولة على منصة Vercel باتباع الخطوات التالية:

1. قم بإنشاء حساب على [Vercel](https://vercel.com) إذا لم يكن لديك حساب بالفعل
2. قم بتوصيل حسابك على GitHub بحساب Vercel
3. انقر على زر "New Project" في لوحة تحكم Vercel
4. اختر مستودع المشروع من قائمة المستودعات المتاحة
5. اضبط الإعدادات التالية:
   - **Project Name**: creative
   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: next build
6. انقر على زر "Deploy" للبدء في عملية النشر

بعد اكتمال عملية النشر، سيكون الموقع متاحًا على الرابط:
[https://creative-dttddsgjj-hossin-jomms-projects.vercel.app](https://creative-dttddsgjj-hossin-jomms-projects.vercel.app)

2. **تثبيت التبعيات**
```bash
npm install
# أو
yarn install
```

3. **إعداد متغيرات البيئة**
```bash
cp .env.local.example .env.local
```
ثم قم بتعديل الملف `.env.local` وإضافة القيم المناسبة.

4. **تشغيل المشروع**
```bash
npm run dev
# أو
yarn dev
```

5. **فتح المتصفح**
انتقل إلى `http://localhost:3001`

## بيانات تسجيل الدخول للإدارة

- **الرابط**: `http://localhost:3001/admin/login`
- **اسم المستخدم**: `Hossin`
- **كلمة المرور**: `Jommaa1925`

## هيكل المشروع

```
websait/
├── app/                    # صفحات Next.js (App Router)
│   ├── admin/             # صفحات لوحة الإدارة
│   │   ├── dashboard/     # لوحة التحكم الرئيسية
│   │   └── login/         # صفحة تسجيل الدخول
│   ├── api/               # API Routes
│   │   ├── admin/         # APIs الإدارة
│   │   └── portfolio/     # APIs المعرض
│   ├── globals.css        # الأنماط العامة
│   ├── layout.tsx         # التخطيط الرئيسي
│   └── page.tsx           # الصفحة الرئيسية
├── components/            # المكونات القابلة لإعادة الاستخدام
│   ├── admin/             # مكونات لوحة الإدارة
│   ├── About.tsx          # قسم عن الشركة
│   ├── Contact.tsx        # قسم التواصل
│   ├── Footer.tsx         # التذييل
│   ├── Header.tsx         # الرأس
│   ├── Hero.tsx           # البانر الرئيسي
│   ├── Portfolio.tsx      # معرض الأعمال
│   ├── Services.tsx       # قسم الخدمات
│   ├── WhatsAppFloat.tsx  # أيقونة واتساب العائمة
│   └── WhyChooseUs.tsx    # قسم المميزات
├── data/                  # ملفات البيانات
│   └── portfolio.json     # بيانات المعرض
├── public/                # الملفات العامة
└── ...
```

## الميزات الأمنية

- 🔐 تشفير كلمات المرور باستخدام bcrypt
- 🎫 مصادقة JWT للجلسات الآمنة
- 🛡️ حماية API routes للإدارة
- 🚫 منع الوصول المباشر للوحة الإدارة
- ✅ التحقق من صحة البيانات

## التخصيص

### تغيير الألوان
يمكنك تعديل الألوان في ملف `tailwind.config.js`:

```javascript
colors: {
  primary: {
    // ألوانك المخصصة
  },
  secondary: {
    // ألوانك المخصصة
  }
}
```

### تغيير المحتوى
- النصوص: عدّل المكونات في مجلد `components/`
- الصور: استبدل الروابط في المكونات
- معلومات التواصل: عدّل ملف `.env.local`

### إضافة خدمات جديدة
عدّل مصفوفة `services` في ملف `components/Services.tsx`

## النشر

### Vercel (موصى به)
1. ادفع الكود إلى GitHub
2. اربط المستودع مع Vercel
3. أضف متغيرات البيئة في إعدادات Vercel
4. انشر المشروع

### خوادم أخرى
```bash
npm run build
npm start
```

## المساهمة

1. Fork المشروع
2. أنشئ فرع للميزة الجديدة (`git checkout -b feature/amazing-feature`)
3. Commit التغييرات (`git commit -m 'Add amazing feature'`)
4. Push للفرع (`git push origin feature/amazing-feature`)
5. افتح Pull Request

## الترخيص

هذا المشروع مرخص تحت رخصة MIT - انظر ملف [LICENSE](LICENSE) للتفاصيل.

## الدعم

إذا واجهت أي مشاكل أو لديك أسئلة، يرجى فتح issue في المستودع.

---

**تم تطويره بواسطة Creative Plus Team** 🚀