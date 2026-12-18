# خطوات تجهيز النشر

هاي نسخة مستقلة للـ Open Source. ملفات مشروعك الأصلي والباك إند والداشبورد وملف .env مش موجودة فيها.

## 1. راجع حقوق النشر
- افحص ملفات templates وcatalog.json وتأكد إن كل الكود والمحتوى المتبقي ملكك أو معك إذن بإعادة نشره.
- تم استبعاد قوالب iCenter وE-commerce وقوالب GSAP وقوالب HyperUI ودaisyUI المعلّمة بالمصدر وأي قوالب يظهر فيها رابط خارجي (عدا تعريف SVG).
- ممكن تكون في أجزاء تخص طرف ثالث بدون علامة واضحة في المصدر. احذفها إذا ما عندك إذن.
- بعد التأكد، إذا اخترت MIT، انسخ LICENSE-MIT.template.txt إلى LICENSE واستبدل [COPYRIGHT HOLDER] باسم مالك الحقوق الصحيح.
- غيّر license في package.json إلى MIT، وprivate إلى false فقط بعد الموافقة على الحقوق. حدّث package-lock.json باستخدام npm install --package-lock-only.
- احذف LICENSE-MIT.template.txt وملف PUBLISHING.md إذا رغبت بعد إكمال المراجعة.

## 2. اختبر المشروع

داخل المجلد من PowerShell:

```powershell
npm ci
npm test
npm run test:angular
npm pack --dry-run
```

## 3. GitHub

أنشئ مستودعًا عامًا جديدًا باسم uiforge-angular بعد مراجعة الحقوق. لا تستبدل مشروعك الأصلي ولا ترفع ملف .env من الباك إند.

```powershell
git init
git add .
git commit -m "Initial UIForge Angular release"
git branch -M main
git remote add origin https://github.com/mohmmad2044459/uiforge-angular.git
git push -u origin main
```

الرابط المتوقع أعلاه لمستودع جديد. تأكد من إنشائه قبل تنفيذ git push.

## 4. npm

اسم الحزمة المقترح @mohmmad2044459/uiforge-angular. لازم تملك اسم النطاق على npm أو تعدّل الاسم إلى نطاق تملكه. فعّل 2FA بحساب npm.

```powershell
npm login
npm pack --dry-run
npm publish --access public
```

بعد النشر وتجربة الحزمة على مشروع آخر:

```powershell
npx --package=@mohmmad2044459/uiforge-angular uiforge list
npx --package=@mohmmad2044459/uiforge-angular uiforge add paloma-fixed-navbar
```

## 5. Claude for Open Source

رفع الكود أو نشر الحزمة وحده لا يكفي للقبول. حافظ على المشروع، أصلح المشاكل الحقيقية، وثّق الاستخدام ومساهمات المطورين الفعلية. عندما تحقق أحد المسارات الرسمية أو يكون للمشروع تأثير موثّق، قدّم عبر https://claude.com/contact-sales/claude-for-oss.

لا ترفع بيانات سرية أو مفاتيح أو كلمات مرور أو بيانات تخص الشركة. إذا سبق نشر بيانات اعتماد حقيقية، ألغها أو غيّرها قبل نشر مشروع جديد.
