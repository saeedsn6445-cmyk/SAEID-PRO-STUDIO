# بسته‌بندی اندروید SAEID PRO STUDIO V10

این مخزن اکنون پیکربندی Capacitor 8 دارد تا نسخه وب موجود در یک پوسته بومی Android قرار بگیرد. پوشه `android/` پس از نصب وابستگی‌ها و اجرای دستور افزودن پلتفرم ساخته می‌شود؛ عمداً فایل‌های Gradle ساختگی یا APK غیرقابل‌اعتماد داخل ZIP قرار نگرفته‌اند.

## پیش‌نیازها
- Node.js نسخه 22 یا بالاتر
- Android Studio نسخه 2025.2.1 یا بالاتر
- Android SDK و ابزارهای Build Tools؛ حداقل Android API 24 برای Capacitor 8
- برای تست روی گوشی: USB debugging یا اجرای مستقیم از Android Studio

## ساخت پروژه Android
در پوشه اصلی پروژه اجرا کنید:

```bash
npm install
npm run cap:add:android
npm run android:open
```

در دفعات بعد، پس از تغییر فایل‌های وب:

```bash
npm run cap:sync:android
npm run android:open
```

برای ساخت APK آزمایشی از Android Studio گزینه Build > Build APK(s) را انتخاب کنید؛ یا در ترمینال:

```bash
npm run android:build:debug
```

خروجی Debug در مسیر `android/app/build/outputs/apk/debug/` ساخته می‌شود. برای انتشار عمومی باید کلید امضای اختصاصی ایجاد و نسخه Release امضا شود؛ کلید امضا نباید در Git یا ZIP عمومی قرار بگیرد.


## ساخت خودکار APK در GitHub Actions (روش پیشنهادی)

فایل `.github/workflows/android-debug-apk.yml` مسیر ساخت ابری را تعریف می‌کند. پس از قرارگرفتن کل سورس پروژه در مخزن GitHub، از زبانه Actions گردش‌کار **Build Android Debug APK** را انتخاب و گزینه Run workflow را اجرا کنید. گردش‌کار Node.js، Java و Android SDK را آماده می‌کند، تست‌ها را اجرا می‌کند، پروژه بومی را با Capacitor می‌سازد و APK آزمایشی را در بخش Artifacts همان اجرای موفق قرار می‌دهد.

این مسیر تا زمانی که workflow در مخزن قرار نگرفته و اجرای آن با موفقیت تمام نشده باشد، APK تولیدشده محسوب نمی‌شود.

## میکروفون و تست دستگاه
برای ضبط میکروفون، مجوز `android.permission.RECORD_AUDIO` باید در `android/app/src/main/AndroidManifest.xml` وجود داشته باشد و درخواست مجوز زمان اجرا در دستگاه آزمایش شود. رفتار `getUserMedia` در WebView و تأخیر صوتی باید روی Honor X7 / Android 11 بررسی شود. تا پیش از این تست‌ها، ضبط بومی و عملکرد کم‌تأخیر تأییدشده محسوب نمی‌شود.

## نکته مهم درباره نسخه فعلی
این پیکربندی، مسیر تولید پروژه Android را آماده می‌کند؛ اما APK در این محیط ساخته نشده است، چون Android SDK و Android Studio نصب نیستند. Capacitor 8 از Android 7 به بعد پشتیبانی می‌کند و Android 11 در محدوده پشتیبانی آن است.
