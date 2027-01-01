# LACFST

الموقع الرسمي لـ **الجمعية الليبية للبصمة الكربونية والتحول المستدام**  
**Libyan Association for Carbon Footprint and Sustainable Transition**

هذا الملف دليل تشغيل المشروع محلياً، وبناء النسخة النهائية، وتعديل المحتوى، ورفع التحديثات إلى GitHub.

---

## المتطلبات

ثبّت البرامج التالية قبل التشغيل:

| البرنامج | الإصدار المطلوب | التحقق |
|---|---|---|
| [Node.js](https://nodejs.org/) | 22 أو أحدث | `node -v` |
| npm | يأتي مع Node.js | `npm -v` |
| [Git](https://git-scm.com/) | أي إصدار حديث | `git --version` |

على Windows افتح **PowerShell** أو **Terminal** داخل مجلد المشروع.

---

## التشغيل المحلي

الموقع داخل المجلد `web/`. نفّذ الأوامر بالترتيب:

```bash
cd web
npm install
npm run dev
```

بعد ظهور رسالة الجاهزية افتح المتصفح على:

- العربية (الافتراضي): [http://localhost:4321](http://localhost:4321)
- الإنجليزية: [http://localhost:4321/en](http://localhost:4321/en)

أوقف الخادم بـ `Ctrl + C`.

النسخة المنشورة على GitHub Pages: [https://mohammedhamza123.github.io/LACFST/](https://mohammedhamza123.github.io/LACFST/)

### أوامر مفيدة أثناء التطوير

```bash
npm run start      # نفس npm run dev
npm run build      # بناء الموقع الستاتيكي
npm run preview    # معاينة النسخة المبنية
```

`npm run preview` يعمل بعد `npm run build` فقط، ويفتح عادة على [http://localhost:4321](http://localhost:4321).

---

## بناء النسخة النهائية

من داخل `web/`:

```bash
npm run build
```

المخرجات تُحفظ في `web/dist/` وهي جاهزة لأي استضافة ستاتيكية (GitHub Pages، Netlify، Cloudflare Pages).

لبناء الموقع على GitHub Pages مع المسار الصحيح للمستودع:

```bash
# Windows PowerShell
$env:SITE="https://mohammedhamza123.github.io"
$env:BASE="/LACFST"
npm run build
```

```bash
# Linux / macOS
SITE=https://mohammedhamza123.github.io BASE=/LACFST npm run build
```

بدون هذه المتغيرات يُبنى الموقع للجذر `/` والنطاق الافتراضي في `web/astro.config.mjs`.

---

## هيكل المشروع

```
LACFST/
├── README.md                 # هذا الدليل
├── .github/workflows/        # نشر تلقائي إلى GitHub Pages
└── web/
    ├── public/               # ملفات ثابتة: فيديو، مجلة PDF، robots
    ├── src/
    │   ├── assets/           # صور الأعضاء والمعرض والشركاء
    │   ├── components/       # مكوّنات الواجهة
    │   ├── content/news/     # مقالات الأخبار (Markdown)
    │   ├── data/             # بيانات JSON: أعضاء، لجان، مؤتمر...
    │   ├── i18n/             # نصوص العربية والإنجليزية
    │   ├── layouts/
    │   ├── pages/            # صفحات العربية
    │   ├── pages/en/         # صفحات الإنجليزية
    │   └── styles/
    ├── astro.config.mjs
    ├── netlify.toml
    └── package.json
```

التقنية: **Astro 5 + Tailwind CSS 3 + React** (للتفاعل فقط). الموقع ثنائي اللغة: العربية في الجذر `/` والإنجليزية تحت `/en`.

---

## الصفحات

| الصفحة | العربية | الإنجليزية |
|---|---|---|
| الرئيسية | `/` | `/en` |
| عن الجمعية | `/about` | `/en/about` |
| الفريق | `/team` | `/en/team` |
| اللجان | `/committees` | `/en/committees` |
| الأنشطة | `/activities` | `/en/activities` |
| المؤتمر | `/conference` | `/en/conference` |
| المجلة | `/magazine` | `/en/magazine` |
| الأخبار | `/news` | `/en/news` |
| التواصل | `/contact` | `/en/contact` |

---

## تعديل المحتوى

عدّل الملفات ثم احفظ؛ خادم التطوير يحدّث الصفحة تلقائياً. أضف النص العربي والإنجليزي معاً.

| ماذا تعدّل | أين |
|---|---|
| اسم الجمعية، الرؤية، التواصل | `web/src/data/site.json` |
| الأعضاء | `web/src/data/members.json` وصور `web/src/assets/team/` |
| اللجان | `web/src/data/committees.json` |
| الأنشطة | `web/src/data/activities.json` |
| المؤتمر | `web/src/data/conference.json` |
| المجلة | `web/src/data/magazine.json` و`web/public/magazine/` |
| الشركاء | `web/src/data/partners.json` |
| الفيديو | `web/src/data/videos.json` و`web/public/media/videos/` |
| أزرار القائمة والعناوين العامة | `web/src/i18n/ui.ts` (مفاتيح `ar` و`en` معاً) |
| خبر جديد | ملف Markdown داخل `web/src/content/news/` |

### إضافة خبر

أنشئ ملفاً مثل `web/src/content/news/example-news.md`:

```md
---
title: عنوان الخبر بالعربية
titleEn: News title in English
description: وصف قصير بالعربية
descriptionEn: Short description in English
pubDate: 2027-01-01
tags: ["إعلان"]
tagsEn: ["Announcement"]
---

نص الخبر بالعربية.
```

الحقول الإنجليزية اختيارية في المخطط، لكن املأها دائماً حتى تظهر صفحة الخبر بالإنجليزية بشكل صحيح.

قاعدة البيانات في JSON: المفتاح العربي بدون لاحقة، والإنجليزي بنفس الاسم مع `En` مثل `title` و`titleEn`.

---

## النشر

### GitHub Pages (تلقائي)

عند الدفع إلى فرع `main` يشغّل GitHub Actions الملف `.github/workflows/deploy-pages.yml` ويبني الموقع وينشره.

الرابط المتوقع بعد النشر:

[https://mohammedhamza123.github.io/LACFST/](https://mohammedhamza123.github.io/LACFST/)

تأكد أن GitHub Pages مفعّل من: **Settings → Pages → Source: GitHub Actions**.

### Netlify

1. اربط المستودع أو ارفع مجلد `web`.
2. إن كان المستودع هو المجلد الأب، اجعل **Base directory** = `web`.
3. أمر البناء: `npm run build` — مجلد النشر: `dist`.
4. الملف `web/netlify.toml` يضبط ذلك تلقائياً.

### Cloudflare Pages

1. اربط المستودع.
2. **Root directory:** `web`
3. **Build command:** `npm run build`
4. **Build output directory:** `dist`

---

## رفع التحديثات إلى GitHub

من جذر المشروع `LACFST` (وليس من داخل `web`):

```bash
git status
git add README.md
git commit -m "Update README with project run guide"
git push origin main
```

لرفع كل التعديلات الحالية:

```bash
git status
git add .
git commit -m "Describe your changes here"
git push origin main
```

المستودع: [https://github.com/mohammedhamza123/LACFST](https://github.com/mohammedhamza123/LACFST)

---

## حل المشاكل الشائعة

**`npm` أو `node` غير معروف**  
ثبّت Node.js 22 ثم أغلق الطرفية وافتحها من جديد.

**المنفذ 4321 مشغول**  
أوقف العملية التي تستخدم المنفذ، أو شغّل: `npm run dev -- --port 4322`

**الصفحة لا تتحدث بعد التعديل**  
أوقف الخادم بـ `Ctrl + C` ثم `npm run dev` مرة أخرى. امسح مجلد `web/.astro` إن بقي المحتوى قديماً.

**فشل `npm install`**  
احذف `web/node_modules` ثم نفّذ `npm install` من داخل `web`.

**الموقع المنشور تظهر روابطه مكسورة**  
تأكد أن البناء على GitHub Pages يستخدم `BASE=/LACFST` كما في ملف النشر التلقائي.

---

## بيانات التواصل

- المقر: زليتن، ليبيا
- الهاتف: `+218 91 374 5900`
- البريد: `libya218218@gmail.com`
- الموقع: [https://www.libya-sustainability.org](https://www.libya-sustainability.org)
- فيسبوك: [صفحة الجمعية](https://www.facebook.com/profile.php?id=61552591642592)

نموذج التواصل يعمل عبر `mailto:` لأن الموقع ستاتيكي بالكامل.
