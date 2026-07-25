<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/27be1b0d-9e4b-45d7-b30d-5a121b2d9afe

## Run Locally

**Prerequisites:**  Node.js >= 22.5 (uses the built-in `node:sqlite` module, so no extra database install is needed)

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in `.env` (copy `.env.example`) to your Gemini API key
3. Run the app:
   `npm run dev`
4. Open http://localhost:3000

### What's real vs. still simulated

- **Real & persisted (SQLite file at `data/karyab.db`):** user registration/login (hashed passwords, session tokens),
  job postings published by employers, and job applications submitted by job seekers. This data survives restarts.
- **Real when `GEMINI_API_KEY` is set, simulated otherwise:** resume optimization, candidate matching, interview
  coaching, job description generation and the other `/api/ai/*` routes.
- **Still simulated/demo data:** 2FA, OAuth social login buttons, admin panel analytics/telemetry/finance numbers,
  and the "Architecture Blueprint" documentation tabs. These are safe to leave as-is for a first launch, or can be
  wired to real data in a follow-up pass.

---


---

## 🚀 دیپلوی آنلاین (فرانت‌اند در Vercel + بک‌اند در Render)

سایت فعلی شما در آدرس **https://karyab-ai-lake.vercel.app/** فقط فرانت‌اند (Vite) را نشان می‌دهد. برای اینکه بخش‌های واقعی (ثبت‌نام، ورود، آگهی شغل، هوش مصنوعی) هم آنلاین کار کنند، باید بک‌اند (`server.ts`) را جدا روی یک سرویس مثل **Render** دیپلوی کنید و فرانت‌اند Vercel را به آن وصل کنید. همه‌چیز از قبل در همین پروژه آماده شده — فقط این مراحل را دنبال کنید:

### قدم ۱ — جایگزین کردن کدها در گیت‌هاب
همان‌طور که قبلاً گفته شد: فایل‌های این پروژه را در ریپازیتوری گیت‌هابی که به Vercel وصل است جایگزین (Upload/Push) کنید.

### قدم ۲ — ساخت بک‌اند در Render.com
1. وارد **render.com** شوید (با گیت‌هاب لاگین کنید).
2. روی **New → Blueprint** بزنید و همان ریپازیتوری گیت‌هاب را انتخاب کنید. Render فایل `render.yaml` را که در این پروژه گذاشته‌ام خودش می‌خواند و تنظیمات را خودکار انجام می‌دهد.
   - اگر Blueprint را نمی‌بینید: **New → Web Service** → ریپازیتوری را انتخاب کنید → Build Command: `npm install && npm run build` → Start Command: `npm run start`.
3. در بخش **Environment**، متغیر `GEMINI_API_KEY` را با کلید واقعی Gemini خودتان اضافه کنید (این کلید را از aistudio.google.com/apikey می‌گیرید).
4. Create/Deploy را بزنید. بعد از چند دقیقه یک لینک به شما می‌دهد، مثل:
   `https://karyab-ai-backend.onrender.com`
   این لینک را کپی کنید — در قدم بعد لازم است.

### قدم ۳ — وصل کردن Vercel به این بک‌اند
فایل `vercel.json` را از قبل برایتان تنظیم کردم و به لینک `https://karyab-ai-backend.onrender.com` اشاره می‌کند (چون در `render.yaml` نام سرویس را `karyab-ai-backend` گذاشته‌ام و Render معمولاً همین نام را به‌عنوان لینک استفاده می‌کند). یعنی **کار اضافه‌ای لازم نیست** — فقط:

1. بعد از ساخت سرویس در Render (قدم ۲)، لینکی که Render واقعاً به شما داد را نگاه کنید.
2. **اگر همان `karyab-ai-backend.onrender.com` بود** — همه‌چیز آماده است، نیازی به تغییر نیست.
3. **اگر لینک متفاوت بود** (مثلاً چون این نام قبلاً توسط شخص دیگری گرفته شده و Render یک پسوند تصادفی اضافه کرده)، فقط کافیست در گیت‌هاب روی فایل `vercel.json` کلیک کنید → مداد ویرایش (✏️) → آدرس داخل `destination` را با لینک واقعی جایگزین کنید → Commit.
4. Vercel به‌طور خودکار به‌محض دیدن این commit، سایت را دوباره دیپلوی می‌کند — لینک همان `karyab-ai-lake.vercel.app` باقی می‌ماند.

### قدم ۴ — تنظیم CORS (اجازه دسترسی بین دو دامنه)
در Render، داخل تنظیمات Environment بک‌اند، یک متغیر اضافه کنید:
```
CORS_ORIGIN = https://karyab-ai-lake.vercel.app
```
(این مقدار از قبل در `render.yaml` هم گذاشته شده، فقط مطمئن شوید دقیقاً همین آدرس ثبت شده باشد.)

### ⚠️ نکته درباره دیتابیس (SQLite)
در پلن رایگان Render، فضای دیسک هر بار که سرور ریستارت یا دوباره دیپلوی شود، **پاک می‌شود** (یعنی کاربران و آگهی‌های ثبت‌شده از بین می‌روند). برای دیتابیسی که همیشه باقی بماند دو راه دارید:
- در Render یک **Persistent Disk** (پولی، ارزان) به سرویس وصل کنید و مسیر `data/` را روی آن دیسک قرار دهید.
- یا در آینده از یک دیتابیس ابری واقعی (مثل Postgres روی Render یا Neon.tech که رایگان هم دارد) استفاده کنید.
برای شروع و تست، همین حالت رایگان کاملاً کافی است.

### خلاصه لینک‌های نهایی
- **فرانت‌اند (سایت اصلی که کاربران می‌بینند):** `https://karyab-ai-lake.vercel.app`
- **بک‌اند (API، فقط داخلی، کاربران مستقیم بازش نمی‌کنند):** لینک Render که در قدم ۲ گرفتید
