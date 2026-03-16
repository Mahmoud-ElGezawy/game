# ألعاب محمد الجيزاوي 🎮

مشروع ألعاب مبني بـ React + Vite.

## أوامر التشغيل

- **تشغيل محلي**: `npm install` ثم `npm run dev`
- **بناء للإنتاج**: `npm run build`

## تشغيل على GitHub Pages

تم ضبط `vite.config.mts` بحيث يكون:

- **base**: `/game/` (نفس اسم الريبو على GitHub)

بعد الرفع على الريبو:

1. ادخل على إعدادات الريبو في GitHub (`Settings`).
2. من قسم **Pages** اختر:
   - **Source**: `GitHub Actions` (المستحسن لمشاريع Vite)، أو فرع جاهز لو هتستخدم سكربت نشر.
3. احفظ الإعدادات، وبعد شوية هيكون الموقع متاح على:

`https://mahmoud-elgezawy.github.io/game/`

