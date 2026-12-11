# PROJECT_CONTEXT — السياق الدائم لمشروع AZIB Admin

> يُقرأ في بداية كل مرحلة، ويُحدَّث في نهايتها قبل إعلانها Done.
> **مستودع عام:** لا أسرار ولا بيانات شخصية حقيقية.

آخر تحديث: **AD03 — Contracts Extraction & Admin Domain Model (مغلقة رسمياً — 2026-12-09).**
**`azib-contracts` v0.1.0 جاهزة:** **43 ملف اختبار / 329 اختباراً** · فاحص الحدود · typecheck · build · **بوابة تغطية على الحرج في CI**.
**هذا المستودع:** AD02 مغلقة · **6 ملفات اختبار / 25 اختباراً** · **لم يُمسّ في AD03**.
**`azib-mobile`:** **350 suite / 2025 اختباراً** · **لم يُمسّ في AD03** (الحذف في M2b).
**بوابة G4** تُغلق بعد دمج هذا التوثيق ووضع المالك وسمَي **`v0.1.0`** و**`gate-G4`** على `azib-contracts`.

---

## 1) القرارات التقنية

| القرار | القيمة المعتمدة | الحالة | المرجع |
|---|---|---|---|
| المستودعات | أربعة: admin · contracts · backend · mobile | مُعتمد | ADR-0001 |
| مصدر الحقيقة | Server-Authoritative (RLS + Edge) | مُعتمد | ADR-0002 |
| نوع التطبيق | SPA بـ React + TypeScript + Vite (لا Next.js) | مُعتمد | ADR-0003 |
| الحالات | ثلاثة محاور موحدة من `azib-contracts` | مُعتمد | ADR-0004 |
| تصدير PDF | عبر الطباعة في المتصفح | مُعتمد | ADR-0005 |
| Super Admin | رفع صلاحيات **JIT** مؤقت مُسجَّل | مُعتمد | ADR-0006 |
| E2E | Playwright | مُعتمد | ADR-0007 |
| الاختبارات الوحدوية | Vitest + Testing Library (لا Jest) | مُعتمد | ADR-0008 |
| التنسيق | Tailwind v4 + `@tailwindcss/vite` · shadcn مؤجّل لـAD05 | مُعتمد | ADR-0009 |
| نظام الوحدات | `type: module` · سكربتات ESM | مُعتمد | ADR-0010 |
| نسختا البناء | `__APP_MODE__` محقون · demo ⇒ `dist-demo` · production ⇒ `dist` | مُعتمد | ADR-0011 |
| الخط | IBM Plex Sans Arabic ذاتي الاستضافة (Fontsource) | مُعتمد | ADR-0012 |
| جيل الأدوات | ESLint 9 وأدواته · بلا `baseUrl` في TS6 · جاهزية i18n صريحة | مُعتمد | ADR-0013 |
| **مصدر العقود** | **`azib-contracts` v0.1.0 بوسم Git — لا تعريف محلي** | **مُعتمد** | **ADR-0014** |
| الأدوار | 12 دوراً افتراضياً · تُمنح من الخادم | مُعتمد | HRD §0.4 |
| Maker ≠ Checker | مفروض في الخادم + فحص COI | مُعتمد | HRD §0.2 |
| سجل التدقيق | إلحاق فقط · **`auditor` قراءة فقط بلا `append`** | مُعتمد | HRD §1 #9 |
| Non-Custodial | لا مال حقيقي داخل اللوحة | مُعتمد | HRD §1 #6/#12 |
| اللغة والاتجاه | `ar` افتراضية + RTL · i18next | مُعتمد | HRD §1.1 |
| الهوية | Royal/Deep Black · Royal/Electric Purple · Mustard/Soft Gold | مُعتمد | HRD §0.7 |
| مدير الحزم | npm فقط | مُعتمد | HRD AD02 §3 |

### 1.1 الحالات الموحدة — مرجع لا مصدر

| المحور | عدد القيم | المصدر |
|---|---|---|
| `application_status` | 11 | **`azib-contracts` v0.1.0** |
| `appeal_status` | 3 | نفسه |
| `disbursement_status` | 5 (محور الإدارة) | نفسه |

**قاعدة صريحة:** القيم **لا تُعاد كتابتها ولا تُعاد تعريفها هنا**. المصدر الوحيد `azib-contracts`، ويُستهلك بوسم. أي تعريف محلي انحراف يُرفض.
**تصادمات معلَنة في الحزمة:** محور الصرف الإداري `ADMIN_*`/`Admin*` · آلة تقديم الوظائف `JOB_APPLICATION_*`/`JobApplication*` · مخططات الإدارة `Admin`-مسبوقة · **`AllowedActions` من `dto` فقط**. **لا قيمة حالة أُعيدت تسميتها.**

---

## 2) إصدارات الأدوات (هذا المستودع)

> **المصدر: `package.json` النهائي المرفق بعد التثبيت.** كل نطاق منسوخ منه حرفياً.
> **`"type": "module"`** · **`"engines": { "node": ">=26.0.0" }`** · مدير الحزم **npm**.
> **إصدارات `azib-contracts` لا تُسجَّل هنا** — تُقرأ من ملفها الخاص (لم يصل بعد).

### 2.1 dependencies (7)

| الحزمة | النطاق المعلن |
|---|---|
| react | `19.3.0` |
| react-dom | `19.3.0` |
| i18next | `^27.1.0` |
| react-i18next | `^18.0.1` |
| clsx | `^2.1.1` |
| tailwind-merge | `^3.7.3` |
| @fontsource/ibm-plex-sans-arabic | `^5.3.1` |

### 2.2 devDependencies (19)

| الحزمة | النطاق المعلن |
|---|---|
| vite | `^8.4.2` |
| @vitejs/plugin-react | `^6.3.1` |
| typescript | `~6.0.3` |
| vitest | `^5.1.2` |
| jsdom | `^31.0.1` |
| @testing-library/react | `^16.3.3` |
| @testing-library/jest-dom | `^8.0.0` |
| @playwright/test | `^1.65.2` |
| tailwindcss | `^4.3.5` |
| @tailwindcss/vite | `^4.3.5` |
| eslint | `^9.39.5` |
| @eslint/js | `^9.39.5` |
| typescript-eslint | `^8.75.0` |
| eslint-plugin-react-hooks | `^7.1.1` |
| globals | `^17.15.0` |
| prettier | `^3.10.0` |
| @types/node | `^26.6.6` |
| @types/react | `~19.3.0` |
| @types/react-dom | `^19.3.0` |

**الإجمالي: 26 حزمة** (7 + 19). وتقرير التشغيل أكّد **ESLint 9.39.5** و**Vitest 5.1.2**.

### 2.3 ما لا يعلنه الملف (بصدق)

| البند | الحالة |
|---|---|
| Node.js | **`>=26.0.0`** نطاق فقط — الإصدار الدقيق للتشغيل غير معلن. |
| npm | مدير الحزم المعتمد، **وإصداره غير معلن** (لا `packageManager` ولا `engines.npm`). |
| الأرقام المقفلة | في `package-lock.json` — الجدولان ينسخان **النطاقات المعلنة**. |

### 2.4 غير مثبّت هنا (مقصود)

`@tanstack/react-query` · `react-hook-form` · `@hookform/resolvers` · `zod` · `@supabase/supabase-js` · **`azib-contracts`** — تُثبَّت في مراحلها (**AD04** وما بعدها) بـADR وتحقق توافق. **`zod` مثبّت في `azib-contracts` لا هنا.**

**`tsconfig.json`:** `strict` · `noUncheckedIndexedAccess` · `noImplicitOverride` · `noFallthroughCasesInSwitch` · `noUnusedLocals` · `noUnusedParameters` · `allowJs: true` + `checkJs: false` · `paths: { "@/*": ["./src/*"] }` — **بلا `baseUrl`** (مهمل في TS6). **لا `ignoreDeprecations`.**

---

## 3) بنية المجلدات (الفعلية بعد AD02)

```
azib-admin/
├─ AGENT_RULES.md · PROJECT_CONTEXT.md · DEVELOPMENT_PROGRESS.md · README.md
├─ docs/ DECISIONS · PRODUCT_POLICIES · THREAT_MODEL · GLOSSARY
├─ package.json · package-lock.json
├─ tsconfig.json                         # بلا baseUrl
├─ vite.config.ts · vitest.config.ts · playwright.config.ts
├─ eslint.config.js · .prettierrc.json · .prettierignore
├─ tailwind.config.js · components.json  # shadcn: تهيئة فقط، بلا مكوّنات
├─ index.html · .env.example · .nvmrc · .gitignore
├─ .github/workflows/ci.yml              # contents: read
├─ scripts/ check-arabic.js · check-dead-buttons.js · check-bundle.js
├─ src/
│  ├─ main.tsx · vite-env.d.ts
│  ├─ app/App.tsx · layouts/RootLayout.tsx
│  ├─ features/start/StartPage.tsx · demo/DemoNotice.tsx
│  ├─ core/env.ts · hooks/use-direction.ts · utils/cn.ts
│  ├─ i18n/index.ts (+ i18nReady) · i18n/locales/{ar,en}.json
│  ├─ types/global.d.ts · styles/globals.css
│  ├─ routes/ · components/{ui,shared,data-table,charts}/   # فارغة
│  └─ providers/ · repositories/ · adapters/{mock,supabase}/ # فارغة
├─ tests/ setup.ts · unit/__tests__/ (6 ملفات / 25 اختباراً)
│  └─ integration/ · e2e/ · a11y/ · security/                # فارغة
└─ public/
```

> **`supabase/` يعيش في `azib-backend` فقط.** و**العقود في `azib-contracts`** — لا نسخة محلية.

**قواعد ثابتة:** لا استدعاء Supabase من مكوّن · لا منطق أعمال في التوجيه · كل نص عبر i18n · خصائص منطقية للـRTL · كل حالة `loading/error/empty` · الفاحصات على مصدر الإنتاج لا على fixtures.

---

## 4) الوظائف المكتملة

| # | الوظيفة | المرحلة | ملاحظات |
|---|---|---|---|
| 1 | ملفات الحوكمة الثمانية بمحتوى فعلي | AD01 | HRD + 16 قاعدة + 33 مرحلة + 7 ADRs + 7 مجموعات قرار + STRIDE + مسرد. |
| 2 | تثبيت حدود المستودعات الأربعة | AD01 | ADR-0001. |
| 3 | تثبيت مبدأ Server-Authoritative | AD01 | ADR-0002؛ الواجهة ليست ضابط أمان. |
| 4 | مشروع Vite + React + TS strict يعمل | AD02 | `build:demo` و`build:prod` أخضران · alias `@/` · بلا `baseUrl`. |
| 5 | نسختا بناء منفصلتان | AD02 | `__APP_MODE__` محقون (ADR-0011). |
| 6 | ثلاثة فاحصات مربوطة بالجودة | AD02 | `check:arabic` + `check:dead-buttons` داخل `lint` · `check:bundle` على `dist`. |
| 7 | ESLint 9 + Prettier + Vitest/Testing Library | AD02 | **6 ملفات / 25 اختباراً**. |
| 8 | i18n (`ar`/RTL) + خط ذاتي الاستضافة | AD02 | `i18nReady` وعد جاهزية مُصدَّر (ADR-0012). |
| 9 | صفحة بدء داكنة صادقة | AD02 | زر واحد يعمل · شارة demo في وضع demo · **بلا منطق أعمال**. |
| 10 | CI أولي بصلاحيات دنيا | AD02 | `contents: read`. |
| 11 | Playwright مهيّأ كهيكل | AD02 | لا تنزيل متصفحات في الفحوص · E2E في AD28. |
| 12 | **`azib-contracts` v0.1.0 مستخرَجة ومختبرة** | **AD03** | **43/329** · الحرج **100/90.62/94.73** فرعاً · **في مستودع العقود لا هنا**. |
| 13 | **اعتماد الحزمة مصدراً وحيداً للعقود** | **AD03** | **ADR-0014**؛ الاستهلاك بوسم · لا تعريف محلي. |

---

## 5) غير المكتملة

- **الصف التالي: M2b (P17.5) في `azib-mobile`** — استهلاك الحزمة وحذف الـ8 shims والوحدات المكرّرة. **ثم AD09 وفق الصف 6؛ AD04 لاحقاً في الصف 9 بعد إغلاق Mobile P24.**
- **`azib-contracts` غير مثبّتة في هذا المستودع بعد** — التثبيت في AD04 بوسم `v0.1.0`.
- **لا `azib-backend`** — AD09/AD25؛ **حتى ذلك الحين لا صلاحيات فعلية**.
- **لا مصادقة ولا RBAC ولا شاشات إدارية ولا طبقة خدمة** — AD04/AD07/AD08 وما بعدهما.
- **لا مكوّنات shadcn** · **لا E2E حقيقي** · **لا تحقق متصفحات فعلية**.
- **كل القرارات البشرية معلّقة** ولا قيمة افتراضية معتمدة.
- **وسم `v0.1.0` و`gate-G4` لم يوضعا بعد.**

---

## 6) الخدمات المتصلة

> **لا شيء متصل.** لا مشروع Supabase، لا مزوّد دفع، لا تخزين، لا بريد، لا Push.
> `.env.example` بثلاثة متغيرات عامة فقط: `VITE_APP_MODE` · `VITE_SUPABASE_URL` · `VITE_SUPABASE_ANON_KEY`.
> **مفتاح Service Role لا يصل المتصفح أبداً**، و`check:bundle` يفشل إن ظهر في `dist`.

---

## 7) الخدمات التجريبية

> **لا بذرة ولا موك ولا مزوّد تجريبي بعد.** صفحة البدء تعمل محلياً بلا شبكة.
> `DemoNotice` بعلامة `AZIB_DEMO` يظهر **في وضع demo فقط** ويُحذف من حزمة الإنتاج.
> عند إنشاء خدمات تجريبية لاحقاً: **`dataOrigin='demo'` إلزامي** + وسم مرئي + نفس عقود الإنتاج.

---

## 8) المشكلات المعروفة

| # | المشكلة | التأثير | الحالة | ملاحظات |
|---|---|---|---|---|
| A1 | المستودع بلا أدوات بناء | — | **Closed (AD02)** | البناء أخضر. |
| A2 | `azib-contracts` غير موجود | — | **Closed (AD03)** | v0.1.0 · **43/329** · غير مثبّتة هنا بعد (AD04). |
| A3 | `azib-backend` غير موجود | لا RLS ولا Edge | Open | AD09/AD25؛ **لا صلاحيات فعلية قبلها**. |
| A4 | سبع مجموعات قرار بشري معلّقة | لا لجنة ولا أسباب ولا نطاقات ولا تصدير ولا خمول ولا احتفاظ ولا أدوار مؤسسة | Open | **لا يخترعها الوكيل**. |
| A5 | لا CI | — | **Closed (AD02 أولي)** | التوسيع في AD30. |
| A6 | لا اختبارات | — | **Closed جزئياً (AD02)** | 6/25 · التغطية الحقيقية AD28. |
| A7 | خطر انحراف الحالات | — | **Closed (AD03)** | مصدر وحيد + استهلاك بوسم (ADR-0014). |
| A8 | لا مزوّد دفع مرخّص | لا مال حقيقي | Accepted | Non-Custodial. |
| A9 | لا تحقق متصفحات/أجهزة | لا ادعاء توافق | Open | jsdom فقط ⇒ AD29. |
| A10 | سياسة الاحتفاظ غير معتمدة | لا حذف/أرشفة نهائية | Open | تحجب AD27. |
| A11 | لا مكوّنات shadcn | نظام تصميم غير مبنٍ | Open (مخطّط) | AD05. |
| A12 | Playwright هيكل فقط | لا E2E | Open (مخطّط) | AD28. |
| A13 | `isolate:false` في Vitest | أداء اختبارات | Open (اختياري) | **لم تُطبَّق** في المستودعين. |
| A14 | §2 ناقص الإصدارات | — | **Closed (AD02)** | 26 حزمة من الملف النهائي · §2.3 يوثّق غير المعلن. |
| **A15** | **فجوة تغطية أساس الحزمة** | `errors.ts` 36%/12% · `result.ts` 7.69%/0% | Open | اختباراهما في Mobile لم يُنقلا · **خارج الحرج ⇒ ليس حاجزاً**. |
| **A16** | **هامش `sod` فرعاً +0.62** | أي فرع جديد بلا اختبار يُسقط البوابة | Open | هشاشة معلَنة. |
| **A17** | **Tokens البيانية غير مُمارَسة** | `src/tokens` 66.66%/65.51% | Open | 0% أسطر لـmotion/radius/shadows/spacing/typography/tokens. |
| **A18** | **تغطية متفرقة في الحزمة** | `common` 80%/0% دوال · `applicant-view` 66.66% أسطر · `donation-display` 50% دوال · براميل النطاق 0% | Open | ملفات الأنواع 0% **متوقّع**. |
| **A19** | **`permissions`/`sod`/`dto`/مخططات الإدارة بلا مسارات فرعية** | استهلاك من الجذر فقط | Open | إضافة `exports` بقرار لاحق. |
| **A20** | **ازدواج مؤقت مع Mobile** | المنقول موجود في الطرفين | Open | يُغلق في **M2b** · 10 اختبارات تبقى Mobile. |
| **A21** | **`sizeBucket` غير مُصدَّر من برميل `cost-sharing`** | متاح بمساره فقط | Open | بند صغير. |

---

## 9) الخطوة التالية

**الصف التالي من جدول التشابك: M2b (P17.5) في `azib-mobile`** — استهلاك `azib-contracts` بوسم `v0.1.0` وحذف الـ8 shims والوحدات المكرّرة. **ثم AD09 (Backend Foundation) وفق الصف 6؛ AD04 لاحقاً في الصف 9 بعد إغلاق Mobile P24.**

**المطلوب:** **دمج هذا التوثيق + وضع المالك وسمَي `v0.1.0` و`gate-G4` على `azib-contracts` + مراقبة `release.yml` + إشارة البدء.**

**🔴 درس مُلزِم:** في بداية المرحلة **تُطلب كل الملفات التي ستُمسّ فعلاً**، وعلى المالك مطابقة قائمة المطلوب بقائمة «ملفات معدلة» المعلَنة قبل الاعتماد. أي نقص **يُعلن بنداً مفتوحاً في نفس الرد**، لا جزءاً رابعاً.
**🔴 دروس AD03 المُلزِمة:** لا تدّعِ أن إعداداً «موروث» بلا تحقّق · إعادة تصدير نوع فقط قد تصادم تحت `export *` · صلاحية مميزة خارج قائمة الحساسات تُستثنى صراحةً من المنح الأساسي · **Auditor قراءة فقط** · استورد الاسم من مساره الصحيح · **الفروع الميتة تُزال أو تُغطّى ولا تُخفض العتبة** · **بوابة التغطية يجب أن تكون في CI**.
