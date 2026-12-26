# گزارش روزانه: برنامه‌ی ویندوز

برنامه‌ی نصب‌شدنی برای ویندوز ۱۰ و ۱۱ (۶۴ بیتی). فایل نصب `exe` را گیت‌هاب می‌سازد.

## روش اول: از سایت گیت‌هاب (بدون نصب چیزی)

1. فایل zip را Extract کنید.
2. در github.com وارد شوید، **New repository** را بزنید، اسم بدهید (مثلاً `study-report`) و **Create repository** را بزنید.
3. روی **uploading an existing file** بزنید (یا **Add file** و **Upload files**). همه‌ی فایل‌ها را انتخاب کنید و **Commit changes** را بزنید.
4. فایل `build.yml` را باز کنید، آیکن مداد را بزنید، اسم فایل را به متن زیر تغییر دهید و **Commit changes** را بزنید:

```
.github/workflows/build.yml
```

5. تب **Actions** را باز کنید و چند دقیقه صبر کنید تا تیک سبز بیاید.
6. در صفحه‌ی اصلی مخزن، بخش **Releases** را باز کنید و `StudyReport-Setup-1.0.0.exe` را دانلود کنید.

## روش دوم: با دستور (نیاز به Git)

اول یک مخزن **خالی** در گیت‌هاب بسازید. بعد داخل پوشه‌ی Extract شده PowerShell باز کنید و این دستورها را اجرا کنید (`USERNAME` را عوض کنید):

```powershell
mkdir .github\workflows
move build.yml .github\workflows\
git init
git add .
git commit -m "app"
git branch -M main
git remote add origin https://github.com/USERNAME/study-report.git
git push -u origin main
```

اگر موقع `commit` خطای `Author identity unknown` دیدید، این دو دستور را بزنید و دوباره از `git commit` ادامه دهید:

```powershell
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

## نصب

- فایل `exe` را اجرا کنید. اگر هشدار SmartScreen آمد (برنامه امضای دیجیتال ندارد)، **More info** و بعد **Run anyway** را بزنید.
- میان‌بر «گزارش روزانه» روی دسکتاپ و منوی Start ساخته می‌شود.
- حذف برنامه: Settings، بخش Apps، گزینه‌ی StudyReport.
- برای آوردن اطلاعات گوشی: در گوشی «پشتیبان» بگیرید و در برنامه «بازیابی» کنید.

## تغییر برنامه

هر بار فایلی مثل `index.html` را در گیت‌هاب عوض کنید، فایل نصب تازه ساخته می‌شود. اگر روی نسخه‌ی قبلی نصبش کنید، اطلاعات می‌ماند.

## اگر Actions قرمز شد

روی مرحله‌ی قرمز بزنید و متن خطا را برای Claude بفرستید.
