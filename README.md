# AZIB Admin

لوحة ويب **مستقلة** لإدارة مبادرة **«عازب | AZIB»** غير الربحية لتيسير الزواج في السوق الأول (صنعاء/اليمن).

> **ليست واجهة مستفيد.** الجمهور هو فريق العمل المخوّل فقط.
> تطبيق المستفيد/المتبرع/الشريك/المتطوع هو `azib-mobile`.

---

## المستودعات الأربعة

| المستودع | الدور |
|---|---|
| **azib-admin** | هذا المستودع — واجهة الويب الإدارية. |
| **azib-contracts** | الأنواع والحالات الموحدة والآلات النقية والمخططات المشتركة. |
| **azib-backend** | Schema · RLS · Edge Functions · التحقق النهائي · سجل التدقيق. |
| **azib-mobile** | تطبيق الهاتف للمستخدمين النهائيين. |

**الاتجاه:** admin وmobile يستهلكان contracts؛ backend يفرض القواعد. **لا يستورد أي مستودع من admin.**

---

## الحالة

**المرحلة التالية:** AD03 — Contracts (**بعد وسم `gate-G3`**).
**AD02 — Project Setup & Development Environment مغلقة** (2026-12-09).

| المؤشر | الحالة |
|---|---|
| أدوات البناء | ✅ Vite + React + TypeScript strict · alias `@/` · **بلا `baseUrl`** |
| التنسيق | ✅ Tailwind v4 عبر `@tailwindcss/vite` · `components.json` + `cn()` |
| الجودة | ✅ ESLint 9 + Prettier · **الفاحصات الثلاثة** |
| الاختبارات | ✅ **6 ملفات / 25 اختباراً** (Vitest + Testing Library) |
| نسختا البناء | ✅ `build:demo` ⇒ `dist-demo` · `build:prod` ⇒ `dist` |
| فاحص الحزمة | ✅ `check:bundle` على `dist` الإنتاجي — يرفض `service_role` وعلامة Demo |
| اللغة والاتجاه | ✅ `ar` + RTL · **خط ذاتي الاستضافة** · `meta noindex` |
| CI | ✅ أولي بـ`permissions: contents: read` |
| **مكوّنات shadcn** | ⛔ **غير منسوخة** — AD05 |
| **Playwright E2E** | ⛔ **هيكل فقط** — لا متصفحات منزّلة · AD28 |
| **منطق أعمال / شاشات إدارية** | ⛔ **لا شيء** — صفحة بدء فقط |
| **المصادقة / RBAC** | ⛔ غير موجودة — AD07/AD08 |
| **`azib-contracts` / `azib-backend`** | ⛔ غير موجودين — AD03 وAD09/AD25 |
| **Supabase** | ⛔ غير متصل — لا طلبات شبكة |
| بوابة G3 | ✅ مُحقَّقة (الوسم بعد دمج وثائق AD02) |
| تحقق متصفحات فعلية | ⛔ **لم يُجرَ** — jsdom فقط · AD29 |

---

## أوامر التشغيل والفحوص

```bash
npm ci                 # تثبيت من package-lock.json الناتج
npm run dev            # وضع demo على 127.0.0.1:5173

npm run lint           # ESLint + check:arabic + check:dead-buttons
npm run typecheck      # tsc --noEmit
npm test               # Vitest (6 ملفات / 25 اختباراً)

npm run build:demo     # ⇒ dist-demo
npm run build:prod     # ⇒ dist (backend مفروض)
npm run check:bundle   # يفحص dist الإنتاجي فقط

npm run format         # Prettier كتابة
npm run format:check   # Prettier تحقق
npm run e2e            # Playwright — اختياري، خارج lint/test/CI
```

**الفاحصات الثلاثة:**
- **`check:arabic`** — أحرف عربية خارج `i18n/locales`؛ الاستثناء `// i18n-allow-arabic` على **نفس السطر**.
- **`check:dead-buttons`** — معالج فارغ/`null`/`undefined`/`TODO`/`FIXME` (بما فيها المتداخل)؛ **يفحص `src/` فقط**.
- **`check:bundle`** — يرفض `service_role` · `AZIB_DEMO` · `demo-notice` في `dist`.

---

## المبادئ الحاكمة

- **Server-Authoritative:** الصلاحيات تُفرض في الخادم؛ إخفاء زر ليس ضابط أمان.
- **Non-Custodial:** لا محفظة ولا Escrow ولا تحويل داخلي؛ المال الحقيقي عبر مزوّد مرخّص خارج النظام.
- **الخصوصية:** الحد الأدنى من الظهور افتراضي؛ بيانات المستفيدين لدور مخوّل بحاجة فعلية.
- **المراجعة البشرية:** لا قرار آلي نهائي؛ التقييم استشاري فقط.
- **Maker ≠ Checker** و**منع تضارب المصالح** — مفروضان في الخادم.
- **سجل تدقيق إلحاق فقط:** لا حذف ولا تعديل من الواجهة.
- **لا حذف نهائي للمهم:** أرشفة بسبب مُسجَّل.

---

## المكدس

React + TypeScript (strict) + **Vite** كـ**SPA** · **Tailwind v4** · **Vitest + Testing Library** · **Playwright** (هيكل) · i18next (`ar` + RTL) · **IBM Plex Sans Arabic ذاتي الاستضافة** · ESLint 9 + Prettier · **npm فقط**.

> **الإصدارات:** `PROJECT_CONTEXT §2` يسجّل **26 حزمة** من `package.json` النهائي — **7 dependencies + 19 devDependencies** · `engines.node: >=26.0.0` · `type: module`. **وإصدار npm غير معلن في الملف** (لا `packageManager`)، وكذلك Node الدقيق — موثّقان في §2.3. **لا أرقام مخترعة.**

---

## قيود صادقة معروفة

- **لا منطق أعمال ولا شاشات إدارية:** ما يوجد **صفحة بدء** بزر واحد يعمل (تبديل اللغة).
- **لا مكوّنات shadcn:** `components.json` + `cn()` فقط؛ النسخ في **AD05**.
- **Playwright هيكل فقط:** `--pass-with-no-tests`، ولا تنزيل متصفحات في الفحوص؛ E2E الحقيقي في **AD28**.
- **jsdom ليس متصفحاً:** لا ادعاء توافق بصري؛ القياس الفعلي في **AD29**.
- **لا `azib-contracts` ولا `azib-backend`:** حتى AD25 **لا صلاحيات فعلية**، ولا يُدّعى وجودها.
- **لا Supabase ولا شبكة:** `.env.example` بثلاثة متغيرات عامة فقط، و**Service Role لا يصل المتصفح**.
- **سبع مجموعات قرار بشري معلّقة** (اللجنة/النصاب/الأغلبية · أسباب القرار · نطاقات التقييم · التصدير · الخمول · الاحتفاظ · أدوار المؤسسة) — **لا قيمة افتراضية معتمدة**.
- **لا طبقة بيانات ولا نماذج:** `@tanstack/react-query` · `react-hook-form` · `zod` · `@supabase/supabase-js` **غير مثبّتة** — مقصود في AD02، وتُثبَّت في AD04 وما بعدها.
- **اقتراح `isolate: false` في Vitest** ملاحظة أداء **اختيارية، ليس بوابة**، ولم تُطبَّق.

---

## الحوكمة

- [`AGENT_RULES.md`](AGENT_RULES.md) — HRD كاملة + **16 قاعدة إلزامية** + حلقة العمل.
- [`PROJECT_CONTEXT.md`](PROJECT_CONTEXT.md) — الحالة التقنية والخطوة التالية.
- [`DEVELOPMENT_PROGRESS.md`](DEVELOPMENT_PROGRESS.md) — حالة المراحل الـ33.
- [`docs/DECISIONS.md`](docs/DECISIONS.md) — ADR-0001 … ADR-0013.
- [`docs/PRODUCT_POLICIES.md`](docs/PRODUCT_POLICIES.md) — قرارات بشرية معلّقة.
- [`docs/THREAT_MODEL.md`](docs/THREAT_MODEL.md) — مسودة STRIDE.
- [`docs/GLOSSARY.md`](docs/GLOSSARY.md) — المصطلحات.

---

## الهوية البصرية

Royal Black `#09080F` · Deep Black `#100D19` · Royal Purple `#7136C9` · Electric Purple `#9B5CFF` · Mustard `#D9A928` · Soft Gold `#F0CA68`.

أسلوب **Premium Dark** إداري: كثافة معلومات عالية، تباين مقروء، بلا مؤثرات تعيق الاستخدام.

---

## الترخيص

يُحدَّد في مرحلة الوثائق/النشر (AD31/AD32) قبل أي نشر عام للكود.

---

> **هذا المستودع عام.** لا أسرار، ولا بيانات شخصية حقيقية، ولا مفاتيح دفع، ولا Service Role في المتصفح.
