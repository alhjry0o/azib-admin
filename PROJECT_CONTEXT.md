# PROJECT_CONTEXT — السياق الدائم لمشروع AZIB Admin

> يُقرأ في بداية كل مرحلة، ويُحدَّث في نهايتها قبل إعلانها Done.
> **مستودع عام:** لا أسرار ولا بيانات شخصية حقيقية.

آخر تحديث: **AD02 — Project Setup & Development Environment (مغلقة رسمياً — 2026-12-09).**
CI أخضر بالكامل: **6/6 ملفات اختبار · 25/25 اختباراً** · `lint` و`typecheck` نظيفان · `build:demo` و`build:prod` و`check:bundle` خضراء (بتقرير المالك).
**بوابة G3 مُحقَّقة** بشرطها (AD01 + AD02 بأدلة تشغيل فعلية)؛ الوسم `gate-G3` يضعه المالك بعد دمج وثائق AD02.
**قيد صادق:** لا منطق أعمال ولا شاشات إدارية — **صفحة بدء فقط**. ولا `azib-contracts` ولا `azib-backend` بعد.

---

## 1) القرارات التقنية

| القرار | القيمة المعتمدة | الحالة | المرجع |
|---|---|---|---|
| المستودعات | أربعة: admin · contracts · backend · mobile | مُعتمد | ADR-0001 |
| مصدر الحقيقة | Server-Authoritative (RLS + Edge) | مُعتمد | ADR-0002 |
| نوع التطبيق | SPA بـ React + TypeScript + Vite (لا Next.js) | مُعتمد | ADR-0003 |
| الحالات | ثلاثة محاور موحدة من `azib-contracts` | مُعتمد | ADR-0004 |
| تصدير PDF | عبر الطباعة في المتصفح (لا مكتبة توليد) | مُعتمد | ADR-0005 |
| Super Admin | رفع صلاحيات **JIT** مؤقت مُسجَّل | مُعتمد | ADR-0006 |
| E2E | Playwright | مُعتمد | ADR-0007 |
| **الاختبارات الوحدوية** | **Vitest + Testing Library (لا Jest)** | **مُعتمد** | **ADR-0008** |
| **التنسيق** | **Tailwind v4 + `@tailwindcss/vite` · shadcn مؤجّل لـAD05** | **مُعتمد** | **ADR-0009** |
| **نظام الوحدات** | **`type: module` · سكربتات ESM `.js`** | **مُعتمد** | **ADR-0010** |
| **نسختا البناء** | **`__APP_MODE__` محقون · demo ⇒ `dist-demo` · production ⇒ `dist`** | **مُعتمد** | **ADR-0011** |
| **الخط** | **IBM Plex Sans Arabic ذاتي الاستضافة (Fontsource)** | **مُعتمد** | **ADR-0012** |
| **جيل الأدوات** | **ESLint 9 وأدواته · بلا `baseUrl` في TS6 · جاهزية i18n صريحة** | **مُعتمد** | **ADR-0013** |
| الأدوار | 12 دوراً افتراضياً · تُمنح من الخادم | مُعتمد | HRD §0.4 |
| Maker ≠ Checker | مفروض في الخادم + فحص COI | مُعتمد | HRD §0.2 |
| سجل التدقيق | إلحاق فقط · لا واجهة حذف/تعديل | مُعتمد | HRD §1 #9 |
| Non-Custodial | لا مال حقيقي داخل اللوحة | مُعتمد | HRD §1 #6/#12 |
| اللغة والاتجاه | `ar` افتراضية + RTL · i18next | مُعتمد | HRD §1.1 |
| الهوية | Royal/Deep Black · Royal/Electric Purple · Mustard/Soft Gold | مُعتمد | HRD §0.7 |
| مدير الحزم | **npm فقط** | مُعتمد | HRD AD02 §3 |

### 1.1 الحالات الموحدة — مرجع لا مصدر

| المحور | عدد القيم | المصدر |
|---|---|---|
| `application_status` | 11 | `azib-contracts` ← يُستخرج من `azib-mobile` في AD03 |
| `appeal_status` | 3 | نفسه |
| `disbursement_status` | 5 | نفسه |

**قاعدة صريحة:** القيم الكاملة **لا تُعاد كتابتها في هذا المستودع**. مصدر الحقيقة الوحيد هو `azib-contracts`، ويُنسخ حرفياً في **AD03**. أي تعريف محلي للحالات هنا يُعدّ انحرافاً ويُرفض.
**السياق الحالي:** `azib-mobile` أغلق P01–P17 Lite + M2، ووسما `gate-G1` و`gate-G2` موجودان على التزامين مختلفين فيه.

---

## 2) إصدارات الأدوات

> **المصدر الوحيد: `package.json` النهائي المرفق بعد التثبيت (2026-12-09).** كل نطاق أدناه منسوخ منه حرفياً.
> **لا أرقام من الذاكرة ولا من النسخة الأولية ولا من `azib-mobile`.** وما لا يعلنه الملف مذكور صراحةً في §2.3.
> **`"type": "module"`** · **`"engines": { "node": ">=26.0.0" }`** · مدير الحزم **npm** (لا حقل `packageManager`).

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

**الإجمالي: 26 حزمة** (7 + 19). وتقرير التشغيل أكّد **ESLint 9.39.5** و**Vitest 5.1.2** — مطابقان للنطاقين المعلَنين.

### 2.3 ما لا يعلنه الملف (بصدق)

| البند | الحالة |
|---|---|
| Node.js | **`>=26.0.0`** نطاق فقط — **الإصدار الدقيق للتشغيل غير معلن** في الملف. |
| npm | مدير الحزم المعتمد، **وإصداره غير معلن** (لا `packageManager` ولا `engines.npm`). |
| الأرقام المقفلة فعلياً | في `package-lock.json`. **الجدولان أعلاه ينسخان النطاقات المعلنة**، لا الأرقام المقفلة. |

### 2.4 غير مثبّت في AD02 (مقصود)

`@tanstack/react-query` · `react-hook-form` · `@hookform/resolvers` · `zod` · `@supabase/supabase-js` — **لا وجود لها في `package.json`**، لأن AD02 تهيئة فقط بلا طبقة بيانات ولا نماذج. تُثبَّت في مراحلها (**AD04** وما بعدها) بـADR وتحقق توافق.

**قاعدة:** كل تبعية تمرّ على تحقق توافق وتُسجَّل في ADR قبل الاعتماد (HRD §1 #13).

**`tsconfig.json` (بعد إصلاح AD02):** `strict` · `noUncheckedIndexedAccess` · `noImplicitOverride` · `noFallthroughCasesInSwitch` · `noUnusedLocals` · `noUnusedParameters` · `allowJs: true` + `checkJs: false` · `paths: { "@/*": ["./src/*"] }` — **بلا `baseUrl`** (مهمل في TS6؛ `paths` نسبي ويعمل بلاه، وVite/Vitest يعرّفان الـalias مستقلين). **لا `ignoreDeprecations`.**

---

## 3) بنية المجلدات (الفعلية بعد AD02)

```
azib-admin/
├─ AGENT_RULES.md · PROJECT_CONTEXT.md · DEVELOPMENT_PROGRESS.md · README.md
├─ docs/ DECISIONS · PRODUCT_POLICIES · THREAT_MODEL · GLOSSARY
├─ package.json · package-lock.json      # الناتجان من التثبيت
├─ tsconfig.json                         # بلا baseUrl
├─ vite.config.ts                        # define __APP_MODE__ · outDir per mode
├─ vitest.config.ts · playwright.config.ts
├─ eslint.config.js · .prettierrc.json · .prettierignore
├─ tailwind.config.js · components.json  # shadcn: تهيئة فقط، بلا مكوّنات
├─ index.html                            # lang=ar dir=rtl · meta noindex
├─ .env.example · .nvmrc · .gitignore
├─ .github/workflows/ci.yml              # permissions: contents: read
├─ scripts/
│  ├─ check-arabic.js · check-dead-buttons.js · check-bundle.js
│  └─ lib/walk.js
├─ src/
│  ├─ main.tsx · vite-env.d.ts
│  ├─ app/App.tsx
│  ├─ layouts/RootLayout.tsx
│  ├─ features/start/StartPage.tsx
│  ├─ demo/DemoNotice.tsx                # علامة AZIB_DEMO — تُحذف من الإنتاج
│  ├─ core/env.ts                        # appMode + متغيرات Supabase العامة
│  ├─ hooks/use-direction.ts
│  ├─ utils/cn.ts                        # clsx + tailwind-merge
│  ├─ i18n/index.ts (+ i18nReady) · i18n/locales/{ar,en}.json
│  ├─ types/global.d.ts                  # declare const __APP_MODE__
│  ├─ styles/globals.css
│  ├─ routes/ · components/{ui,shared,data-table,charts}/   # فارغة (.gitkeep)
│  └─ providers/ · repositories/ · adapters/{mock,supabase}/ # فارغة (.gitkeep)
├─ tests/
│  ├─ setup.ts                           # jest-dom + cleanup + await i18nReady
│  ├─ unit/__tests__/                    # 6 ملفات · 25 اختباراً
│  └─ integration/ · e2e/ · a11y/ · security/   # فارغة (.gitkeep)
└─ public/                               # فارغ (.gitkeep)
```

> **ملاحظة حدود:** مجلد `supabase/` يعيش في `azib-backend` فقط، ولا يُنشأ في `azib-admin`.

**قواعد ثابتة:** لا استدعاء Supabase من مكوّن · لا منطق أعمال في التوجيه · كل نص عبر i18n · خصائص منطقية للـRTL · كل حالة `loading/error/empty` · **الفاحصات على مصدر الإنتاج لا على fixtures الاختبارات**.

---

## 4) الوظائف المكتملة

| # | الوظيفة | المرحلة | ملاحظات |
|---|---|---|---|
| 1 | **ملفات الحوكمة الثمانية** بمحتوى فعلي | AD01 | HRD + 16 قاعدة + 33 مرحلة + 7 ADRs + 7 مجموعات قرار + STRIDE + مسرد. |
| 2 | **تثبيت حدود المستودعات الأربعة** | AD01 | ADR-0001؛ لا استيراد من admin إلى أي مستودع آخر. |
| 3 | **تثبيت مبدأ Server-Authoritative** | AD01 | ADR-0002؛ الواجهة ليست ضابط أمان. |
| 4 | **مشروع Vite + React + TS strict يعمل** | AD02 | `build:demo` و`build:prod` أخضران · alias `@/` · بلا `baseUrl`. |
| 5 | **نسختا بناء منفصلتان** | AD02 | `__APP_MODE__` محقون ⇒ demo `dist-demo` · production `dist` (ADR-0011). |
| 6 | **ثلاثة فاحصات مربوطة بالجودة** | AD02 | `check:arabic` + `check:dead-buttons` داخل `lint` · `check:bundle` على `dist` الإنتاجي. |
| 7 | **ESLint 9 + Prettier + Vitest/Testing Library** | AD02 | جيل متوافق مثبّت صراحةً (ADR-0013) · **6 ملفات / 25 اختباراً**. |
| 8 | **i18n (`ar`/RTL) + خط ذاتي الاستضافة** | AD02 | `i18nReady` وعد جاهزية مُصدَّر · لا طلبات خارجية للخط (ADR-0012). |
| 9 | **صفحة بدء داكنة صادقة** | AD02 | زر واحد يعمل (تبديل اللغة) · شارة demo في وضع demo فقط · **بلا منطق أعمال**. |
| 10 | **CI أولي بصلاحيات دنيا** | AD02 | `contents: read` · install → lint → typecheck → test → build:demo → build:prod → check:bundle. |
| 11 | **Playwright مهيّأ كهيكل** | AD02 | `--pass-with-no-tests` · **لا تنزيل متصفحات في الفحوص** · E2E الحقيقي AD28. |

> لا شيء آخر مكتمل. أي جدول آخر يبقى فارغاً حتى المرحلة المعنية.

---

## 5) غير المكتملة

- **AD03 → AD33** كلها لم تبدأ. **الصف التالي: AD03 (استخراج `azib-contracts`) ⇒ G4.**
- **لا `azib-contracts` ولا `azib-backend`** — يُبدآن في AD03 وAD09/AD25.
- **لا مصادقة ولا RBAC ولا شاشات إدارية ولا طبقة خدمة** — AD04/AD07/AD08 وما بعدهما.
- **لا مكوّنات shadcn** — `components.json` + `cn()` فقط؛ النسخ في **AD05**.
- **لا E2E حقيقي** — Playwright هيكل فقط؛ الاختبارات في **AD28**.
- **لا تحقق على متصفحات فعلية** — الاختبارات في jsdom؛ القياس في **AD29**.
- **كل القرارات البشرية في `docs/PRODUCT_POLICIES.md` معلّقة** ولا قيمة افتراضية معتمدة.
- **لا طبقة بيانات ولا نماذج:** `@tanstack/react-query` · `react-hook-form` · `zod` · `@supabase/supabase-js` **غير مثبّتة** — مقصود في AD02، وتُثبَّت في **AD04** وما بعدها.

---

## 6) الخدمات المتصلة

> **لا شيء متصل.** لا مشروع Supabase، لا مزوّد دفع، لا تخزين، لا بريد، لا Push.
> `.env.example` يحمل **ثلاثة متغيرات عامة فقط**: `VITE_APP_MODE` · `VITE_SUPABASE_URL` · `VITE_SUPABASE_ANON_KEY`.
> عند ربط أي خدمة يُضاف صف: الخدمة · ما يتصل بها · البيئة · طريقة التحقق · التاريخ · **من تحقّق**.
> **مفتاح Service Role لا يصل المتصفح أبداً** (HRD §1 #4)، و`check:bundle` يفشل إن ظهر في `dist`.

---

## 7) الخدمات التجريبية

> **لا بذرة ولا موك ولا مزوّد تجريبي بعد.** ما يوجد هو **صفحة بدء** تعمل محلياً بلا شبكة.
> العنصر التجريبي الوحيد هو `DemoNotice` بعلامة `AZIB_DEMO`، يظهر **في وضع demo فقط** ويُحذف من حزمة الإنتاج (ADR-0011).
> عند إنشاء خدمات تجريبية لاحقاً: **`dataOrigin='demo'` إلزامي** + وسم مرئي + المرور عبر نفس عقود الإنتاج (HRD §1 #2).

---

## 8) المشكلات المعروفة

| # | المشكلة | التأثير | الحالة | ملاحظات |
|---|---|---|---|---|
| A1 | المستودع بلا أدوات بناء | — | **Closed (AD02)** | Vite/TS/ESLint/Prettier/Vitest مثبّتة والبناء أخضر. |
| A2 | `azib-contracts` غير موجود | لا أنواع مشتركة | Open | يُنشأ في AD03 من `azib-mobile`. |
| A3 | `azib-backend` غير موجود | لا RLS ولا Edge | Open | AD09/AD25؛ **حتى ذلك الحين لا صلاحيات فعلية**. |
| A4 | سبع مجموعات قرار بشري معلّقة | لا لجنة ولا أسباب ولا نطاقات ولا تصدير ولا خمول ولا احتفاظ ولا أدوار مؤسسة | Open | `docs/PRODUCT_POLICIES.md` — **لا يخترعها الوكيل**. |
| A5 | لا CI | — | **Closed (AD02 أولي)** | `ci.yml` بصلاحيات دنيا وأخضر · **التوسيع في AD30**. |
| A6 | لا اختبارات | — | **Closed جزئياً (AD02)** | 6 ملفات / 25 اختباراً · **التغطية الحقيقية AD28**. |
| A7 | خطر انحراف الحالات بين المستودعين | تعريفان متعارضان | Open | يُمنع بقاعدة §1.1 + AD03 (نسخ حرفي). |
| A8 | لا مزوّد دفع مرخّص | لا مال حقيقي | Accepted | مقصود — Non-Custodial. |
| A9 | لا تحقق على متصفحات/أجهزة فعلية | لا ادعاء توافق | Open | jsdom فقط ⇒ AD29. |
| A10 | سياسة الاحتفاظ غير معتمدة | لا حذف/أرشفة نهائية | Open | مع A4؛ تحجب AD27. |
| A11 | **لا مكوّنات shadcn** | نظام تصميم غير مبنٍ | Open (مخطّط) | `components.json` + `cn()` فقط ⇒ **AD05**. |
| A12 | **Playwright هيكل فقط** | لا E2E · لا متصفحات منزّلة | Open (مخطّط) | `--pass-with-no-tests` ⇒ **AD28**. |
| A13 | اقتراح `isolate: false` في Vitest | أداء اختبارات | Open (اختياري) | **ملاحظة أداء لا بوابة**؛ لم تُطبَّق. |
| A14 | §2 ناقص الإصدارات | — | **Closed (AD02)** | §2 مكتمل من `package.json` النهائي المرفق: **26 حزمة** (7 dependencies + 19 devDependencies) · `engines.node: >=26.0.0` · `type: module`. **و§2.3 يوثّق ما لا يعلنه الملف** (إصدار npm · Node الدقيق). |

---

## 9) الخطوة التالية

**AD03 — Contracts: استخراج `azib-contracts` ⇒ G4.** يعتمد على AD01 + AD02 وقد اكتملا بأدلة تشغيل.

**المطلوب لبدء AD03:** **دمج وثائق AD02 + وسم `gate-G3` + إشارة البدء من المالك.** لا بوابة أخرى.

**نطاق AD03 المتوقع:** إنشاء مستودع `azib-contracts` · نسخ المحاور الثلاثة والآلات النقية والمخططات المشتركة **حرفياً** من `azib-mobile/src/contracts` · سياسة إصدار/استهلاك موثّقة · **بلا IO وبلا React** · وربط `azib-admin` به كـ**مستهلك** فقط.

**🔴 درس مُلزِم لـAD03.0:** **تُطلب كل الملفات التي ستُمسّ فعلاً** (لا ملفات الجزء الأول فقط)، **وعلى المالك مطابقة قائمة المطلوب بقائمة «ملفات معدلة» المعلَنة** قبل الاعتماد. أي نقص **يُعلن بنداً مفتوحاً في نفس الرد**، لا جزءاً رابعاً.

**🔴 دروس AD02 المُلزِمة:** لا تثبيت غير محدد الجيل مع peer deps حساسة · ارفع `package.json`/`lock` **الناتجين** · فاحص يفحص اختباراته نفسها يفشل على fixtures مقصودة ⇒ افحص مصدر الإنتاج · اختبارات DOM تحتاج `cleanup` واختبارات i18n تحتاج **جاهزية صريحة** · **TS6 يرفض `baseUrl` المهمل** ⇒ احذفه ولا تُسكت التحذير · **أي خطر مُعلَن يستطيع إسقاط مجموعة فهو حاجز**.
