# AZIB Admin

لوحة ويب **مستقلة** لإدارة مبادرة **«عازب | AZIB»** غير الربحية لتيسير الزواج في السوق الأول (صنعاء/اليمن).

> **ليست واجهة مستفيد.** الجمهور هو فريق العمل المخوّل فقط.
> تطبيق المستفيد/المتبرع/الشريك/المتطوع هو `azib-mobile`.

---

## المستودعات الأربعة

| المستودع | الدور | الحالة |
|---|---|---|
| **azib-admin** | هذا المستودع — واجهة الويب الإدارية | AD02 مغلقة · **6/25** |
| **azib-contracts** | الأنواع والحالات والآلات والمخططات + permissions/sod/dto | **AD03 مغلقة · v0.1.0 · 43/329** |
| **azib-backend** | Schema · RLS · Edge · التحقق النهائي · التدقيق | ⛔ غير موجود (AD09/AD25) |
| **azib-mobile** | تطبيق الهاتف للمستخدمين النهائيين | **350/2025** · لم يُمسّ في AD03 |

**الاتجاه:** admin وmobile **يستهلكان** contracts بوسم؛ backend **يفرض**. **لا يستورد أي مستودع من admin.**

---

## الحالة

**الصف التالي:** **M2b (P17.5) في `azib-mobile`** — استهلاك الحزمة وحذف الـ8 shims والوحدات المكرّرة. **ثم AD09 وفق الصف 6؛ AD04 لاحقاً في الصف 9.**
**AD03 مغلقة (2026-12-09)** في `azib-contracts`؛ **هذا المستودع لم يُمسّ**.

| المؤشر | الحالة |
|---|---|
| أدوات البناء | ✅ Vite + React + TS strict · alias `@/` · بلا `baseUrl` |
| التنسيق | ✅ Tailwind v4 · `components.json` + `cn()` |
| الجودة | ✅ ESLint 9 + Prettier + **ثلاثة فاحصات** |
| الاختبارات (هنا) | ✅ **6 ملفات / 25 اختباراً** |
| نسختا البناء | ✅ `dist-demo` / `dist` · `check:bundle` على الإنتاج |
| اللغة والخط | ✅ `ar` + RTL · خط ذاتي الاستضافة · `noindex` |
| CI (هنا) | ✅ أولي `contents: read` |
| **العقود المشتركة** | ✅ **`azib-contracts` v0.1.0 · 43/329** · **غير مثبّتة هنا بعد (AD04)** |
| **تغطية الحرج في الحزمة** | ✅ permissions **100%** · sod **90.62%** · state-machines **94.73%** فرعاً · **بوابة في CI** |
| مكوّنات shadcn | ⛔ AD05 |
| Playwright E2E | ⛔ هيكل فقط · AD28 |
| منطق أعمال / شاشات إدارية | ⛔ **لا شيء** — صفحة بدء فقط |
| المصادقة / RBAC | ⛔ AD07/AD08 |
| Supabase / RLS | ⛔ AD09/AD25 — **لا صلاحيات فعلية قبلها** |
| البوابات | ✅ G1 · G2 (Mobile) · G3 (AD02) · **G4 مُحقَّقة بالأدلة** |
| الوسمان `v0.1.0` / `gate-G4` | ⛔ **لم يوضعا بعد** — يضعهما المالك بعد الدمج |
| تحقق متصفحات فعلية | ⛔ jsdom فقط · AD29 |

---

## أوامر التشغيل والفحوص

```bash
npm ci
npm run dev            # وضع demo

npm run lint           # ESLint + check:arabic + check:dead-buttons
npm run typecheck
npm test               # 6 ملفات / 25 اختباراً

npm run build:demo     # ⇒ dist-demo
npm run build:prod     # ⇒ dist (backend مفروض)
npm run check:bundle   # يفحص dist الإنتاجي فقط

npm run format:check
npm run e2e            # اختياري · خارج lint/test/CI
```

---

## المبادئ الحاكمة

- **Server-Authoritative:** الصلاحيات في الخادم؛ إخفاء زر ليس ضابط أمان.
- **Non-Custodial:** لا محفظة ولا Escrow ولا تحويل داخلي.
- **الخصوصية:** الحد الأدنى من الظهور؛ PII لدور مخوّل بحاجة فعلية.
- **المراجعة البشرية:** لا قرار آلي نهائي.
- **Maker ≠ Checker** و**منع COI** — في الخادم.
- **سجل تدقيق إلحاق فقط** · **`auditor` قراءة فقط بلا `append`**.
- **لا حذف نهائي للمهم.**

---

## المكدس

React 19 + TypeScript strict + **Vite** SPA · **Tailwind v4** · **Vitest + Testing Library** · **Playwright** (هيكل) · i18next (`ar`+RTL) · خط ذاتي الاستضافة · ESLint 9 + Prettier · **npm فقط**.
**العقود من `azib-contracts` بوسم Git** — لا تعريف محلي.

> **الإصدارات:** 26 حزمة مسجّلة في `PROJECT_CONTEXT §2` من `package.json` النهائي. **إصدار npm وNode الدقيق غير معلنين في الملف**. **إصدارات الحزمة تُقرأ من ملفها** لا من هنا.

---

## قيود صادقة معروفة

- **لا منطق أعمال ولا شاشات إدارية:** صفحة بدء بزر واحد يعمل.
- **`azib-contracts` غير مثبّتة هنا بعد** — التثبيت في AD04 بوسم `v0.1.0`.
- **لا `azib-backend`** ⇒ **لا صلاحيات فعلية** حتى AD25؛ ولا يُدّعى وجودها.
- **العام في الحزمة 88.65% فرعاً بلا عتبة عامة** — ليس فشلاً، ويُسجَّل كما هو.
- **فجوة تغطية أساس الحزمة:** `errors.ts` 36%/12% · `result.ts` 7.69%/0% (اختباراهما في Mobile).
- **هامش `sod` فرعاً +0.62 فقط** ⇒ هشاشة معلَنة.
- **Tokens البيانية غير مُمارَسة** · `common`/`applicant-view`/`donation-display`/براميل النطاق تغطية جزئية.
- **`permissions`/`sod`/`dto`/مخططات الإدارة تُستهلك من الجذر** — لا مسارات فرعية بعد.
- **ازدواج مؤقت مع Mobile** حتى **M2b** · **10 اختبارات تبقى Mobile**.
- **لا مكوّنات shadcn · لا E2E حقيقي · jsdom ليس متصفحاً.**
- **سبع مجموعات قرار بشري معلّقة** — لا قيمة افتراضية معتمدة.
- **`isolate:false` لم تُطبَّق** — ملاحظة أداء اختيارية.

---

## الحوكمة

- [`AGENT_RULES.md`](AGENT_RULES.md) — HRD + **16 قاعدة إلزامية**.
- [`PROJECT_CONTEXT.md`](PROJECT_CONTEXT.md) — الحالة والإصدارات والخطوة التالية.
- [`DEVELOPMENT_PROGRESS.md`](DEVELOPMENT_PROGRESS.md) — المراحل الـ33.
- [`docs/DECISIONS.md`](docs/DECISIONS.md) — **ADR-0001 … ADR-0014**.
- [`docs/PRODUCT_POLICIES.md`](docs/PRODUCT_POLICIES.md) · [`docs/THREAT_MODEL.md`](docs/THREAT_MODEL.md) · [`docs/GLOSSARY.md`](docs/GLOSSARY.md).

---

## الهوية البصرية

Royal Black `#09080F` · Deep Black `#100D19` · Royal Purple `#7136C9` · Electric Purple `#9B5CFF` · Mustard `#D9A928` · Soft Gold `#F0CA68`.

---

## الترخيص

يُحدَّد في AD31/AD32 قبل أي نشر عام للكود.

---

> **هذا المستودع عام.** لا أسرار، ولا بيانات شخصية حقيقية، ولا مفاتيح دفع، ولا Service Role في المتصفح.
