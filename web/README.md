# LACFST — الموقع الرسمي

موقع ستاتيكي للجمعية الليبية للبصمة الكربونية والتحول المستدام  
**Libyan Association for Carbon Footprint and Sustainable Transition (LACFST)**

التقنية: **Astro 5 + Tailwind CSS 3 + React (للتفاعل فقط)** · RTL عربي · الوضع الفاتح/الداكن

## التشغيل المحلي

```bash
cd web
npm install
npm run dev
```

افتح: [http://localhost:4321](http://localhost:4321)

## البناء

```bash
npm run build
npm run preview
```

المخرجات في مجلد `dist/` جاهزة لأي استضافة ستاتيكية.

## هيكل المشروع

```
web/
├── public/           # favicon, robots, _headers, _redirects
├── src/
│   ├── assets/       # صور الأعضاء، المعرض، المؤتمر، المجلة
│   ├── components/   # Header, Footer, MemberCard, React widgets
│   ├── content/news/ # مقالات Markdown
│   ├── data/         # JSON: أعضاء، لجان، مؤتمر، مجلة...
│   ├── layouts/
│   ├── pages/        # الصفحات الستاتيكية
│   └── styles/
├── astro.config.mjs
├── netlify.toml
└── tailwind.config.mjs
```

## بيانات الاتصال المعتمدة

- المقر: زليتن، ليبيا
- الهاتف: `00218913745900`
- البريد: `libya218218@gmail.com`
- فيسبوك: صفحة الجمعية الرسمية

## النشر

### Cloudflare Pages

1. اربط المستودع (أو ارفع مجلد `web`).
2. إعدادات البناء:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `web` (إن كان المستودع هو المجلد الأب)
3. ملف `public/_headers` يُطبَّق تلقائياً (CSP و X-Frame-Options).

### Netlify

1. New site → اختر المستودع أو اسحب مجلد `web`.
2. يستخدم `netlify.toml` تلقائياً (`npm run build` → `dist`).
3. Headers معرفة في `netlify.toml` و`public/_headers`.

## ملاحظات المحتوى

- العناصر الموسومة بـ **[تجريبي]** قابلة للاستبدال (شركاء، متحدثون، أرشيف، تفاصيل برنامج المؤتمر).
- صور الأعضاء من مجلد `الاعضاء/` منسوخة إلى `src/assets/team/01.jpg` … `13.jpg`.
- نموذج التواصل يعمل عبر `mailto:` (ستاتيكي 100%). يمكن لاحقاً ربط Formspree بسهولة.
