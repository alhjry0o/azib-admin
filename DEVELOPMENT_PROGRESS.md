# DEVELOPMENT_PROGRESS — حالة المراحل (33)

> الحالات: `Not Started` / `In Progress` / `Blocked` / `Done`.
> **Done** = تنفيذ + تحقق فعلي + تحديث وثائق + تقرير صادق.
> **مستودع عام:** لا أسرار ولا بيانات حقيقية.

---

## جدول المراحل

| # | المرحلة | الحالة | تاريخ الإنجاز | ملاحظات |
|---|---|---|---|---|
| AD01 | Requirements, Architecture & Governance | **Done (وثائق)** | 2026-12-09 | 8 ملفات حوكمة · 7 ADRs · 7 مجموعات قرار معلّقة · **لا كود**. |
| **AD02** | **Project Setup & Development Environment** | **Done** | **2026-12-09** | **6/6 ملفات اختبار · 25/25 اختباراً** · lint/typecheck نظيفان · build:demo + build:prod + check:bundle خضراء · CI أخضر · ADR-0008…0013 · **بلا منطق أعمال**. |
| AD03 | Contracts | Not Started | — | **الصف التالي ⇒ G4** · إنشاء `azib-contracts` ونسخ الحالات والآلات من `azib-mobile`. |
| AD04 | Service Layer | Not Started | — | طبقة خدمة فوق Supabase؛ لا استدعاء من المكوّنات. |
| AD05 | Design System | Not Started | — | ألوان الهوية · كثافة إدارية · RTL · تباين · **نسخ مكوّنات shadcn**. |
| AD06 | Layout | Not Started | — | هيكل اللوحة والتنقل والحراس البصرية. |
| AD07 | Auth | Not Started | — | دخول الفريق؛ لا Service Role في المتصفح. |
| AD08 | RBAC | Not Started | — | 12 دوراً · JIT للـSuper Admin · فرض الخادم. |
| AD09 | Backend Foundation | Not Started | — | `azib-backend` · أساس Schema. |
| AD10 | Dashboard | Not Started | — | مؤشرات تشغيلية بلا كشف PII واسع. |
| AD11 | Applications | Not Started | — | طلبات المساعدة بالمحاور الموحدة. |
| AD12 | Reviews / Committees / COI | Not Started | — | **يحجبه قرار اللجنة والنصاب والأغلبية**. |
| AD13 | Financial | Not Started | — | Maker≠Checker · إثبات · سقف تراكمي. |
| AD14 | Weddings | Not Started | — | الأعراس الجماعية. |
| AD15 | Partners | Not Started | — | الشركاء والتحقق والعروض. |
| AD16 | Souk | Not Started | — | سوق الخير — بلا سعر. |
| AD17 | Jobs | Not Started | — | الوظائف. |
| AD18 | Volunteers | Not Started | — | المهام التطوعية. |
| AD19 | CMS | Not Started | — | المحتوى والميثاق؛ النشر معلّق على مراجعة بشرية. |
| AD20 | Users / Support | Not Started | — | دعم بأقل كشف ممكن. |
| AD21 | Reports | Not Started | — | تصدير وفق سياسة معلّقة · PDF بالطباعة. |
| AD22 | Notifications / Tasks | Not Started | — | تنبيهات ومهام داخلية. |
| AD23 | Audit | Not Started | — | قراءة سجل إلحاقي؛ لا حذف ولا تعديل. |
| AD24 | Settings | Not Started | — | إعدادات المنصة. |
| AD25 | Schema / RLS / Edge | Not Started | — | **الضابط الحقيقي للصلاحيات**. |
| AD26 | Connect | Not Started | — | ربط اللوحة بالخادم الفعلي. |
| AD27 | Security | Not Started | — | يستهلك `THREAT_MODEL.md` · يحجبه قرار الاحتفاظ. |
| AD28 | Testing | Not Started | — | Vitest + **Playwright E2E الحقيقي**. |
| AD29 | Performance / A11y | Not Started | — | قياس فعلي على متصفحات. |
| AD30 | CI/CD | Not Started | — | توسيع الـCI الأولي · بوابات جودة بلا `continue-on-error`. |
| AD31 | Deployment | Not Started | — | نشر · أسرار في Secrets لا في المستودع. |
| AD32 | Docs | Not Started | — | استكمال الوثائق التشغيلية. |
| AD33 | Final | Not Started | — | تكامل نهائي وتقرير صادق. |

---

## قائمة تحقق AD01

- [x] `AGENT_RULES.md`: HRD كاملة · المستودعات الأربعة وحدودها · 12 دوراً · 17 وحدة · الهوية · 33 مرحلة · **القواعد الـ16** · القواعد المكمّلة · حلقة العمل · بيئة التنفيذ · DoD.
- [x] `PROJECT_CONTEXT.md` بتسعة أقسام · `DEVELOPMENT_PROGRESS.md` بجدول 33 مرحلة.
- [x] `docs/DECISIONS.md` بـ**ADR-0001…0007** · `docs/PRODUCT_POLICIES.md` بـ**7 مجموعات «بانتظار قرار»**.
- [x] `docs/THREAT_MODEL.md` (STRIDE) · `docs/GLOSSARY.md` · `README.md`.
- [x] **لا كود تطبيق ولا `package.json` ولا `src/`.**

---

## قائمة تحقق AD02

### الأدوات والبناء
- [x] **Vite + React + TypeScript strict** يعمل · alias `@/` · **بلا `baseUrl`** (TS6).
- [x] **نسختا بناء:** `build:demo` ⇒ `dist-demo` · `build:prod` ⇒ `dist` · **`__APP_MODE__` محقون** ⇒ فرع demo يُحذف من الإنتاج.
- [x] **`check:bundle`** يفحص `dist` الإنتاجي فقط ويفشل على `service_role` أو علامة Demo.
- [x] **ESLint 9 + Prettier** · **Vitest + Testing Library** (لا Jest).
- [x] **`type: module`** وسكربتات ESM `.js` قابلة للاختبار الوحدوي.
- [x] **Tailwind v4 + `@tailwindcss/vite`** · `components.json` + `cn()` · **بلا مكوّنات shadcn** (AD05).
- [x] **IBM Plex Sans Arabic ذاتي الاستضافة** عبر Fontsource — لا طلبات خارجية.
- [x] **`index.html`**: `lang=ar` · `dir=rtl` · `meta noindex`.
- [x] **`.env.example`** بثلاثة متغيرات عامة فقط · **`.gitignore` يمنع `.env`**.
- [x] **CI أولي** بـ`permissions: contents: read` · install → lint → typecheck → test → build:demo → build:prod → check:bundle.
- [x] **Playwright هيكل فقط** · `--pass-with-no-tests` · لا تنزيل متصفحات في الفحوص.

### الفاحصات والاختبارات
- [x] **`check:arabic`** مربوط بـ`lint` · يستثني `locales` وJSON · العلامة `// i18n-allow-arabic` على **نفس السطر**.
- [x] **`check:dead-buttons`** مربوط بـ`lint` · **يفحص `src/` فقط** · استخراج جسم المعالج **بعدّ الأقواس** · يلتقط empty/null/undefined/TODO/FIXME **بما فيها المتداخل**.
- [x] **الدوال النقية مُصدَّرة ومُختبَرة على حالات مصطنعة** للفاحصات الثلاثة.
- [x] **6 ملفات اختبار / 25 اختباراً:** `check-dead-buttons` (5) · `check-arabic` (5) · `check-bundle` (5) · `i18n` (4) · `start-page` (3) · `cn` (3).
- [x] **صفحة بدء:** RTL + `lang=ar` · زر اللغة **يغيّر الحالة فعلاً** · شارة demo في وضع demo · **لا زر ميت**.
- [x] **لا نص عربي حرفي في المصدر/الاختبارات** — العربية في `locales` أو `\uXXXX`.

### الإصلاحات الستة (كما وردت من المالك)
- [x] **1 — اعتمادات ESLint غير معلنة/غير مثبتة الجيل:** التثبيت غير المحدد جلب جيل ESLint 10 وتعارض مع `eslint@^9`. **الحل:** تثبيت جيل متوافق صراحةً — `eslint@^9` · `@eslint/js@^9` · `typescript-eslint@^8` · `eslint-plugin-react-hooks@^7` ثم بقية الأدوات. **ورُفع `package.json` + `lock` الناتجان فقط.** المؤكد من التشغيل: **ESLint 9.39.5 · react-hooks ^7.1.1 · Vitest 5.1.2**.
- [x] **2 — `check-arabic.js` يستورد `lineOf` بلا استخدام:** حُذف من الاستيراد ⇒ لا `no-unused-vars`.
- [x] **3 — `check-dead-buttons.js` يفحص اختباراته نفسها ولا يلتقط TODO المتداخل:** استُبدل بنسخة تفحص **`src/` فقط** وتستخرج الجسم **بعدّ الأقواس**.
- [x] **4 — `tests/setup.ts` لا ينظّف DOM ولا ينتظر i18n:** أُضيف `cleanup()` في `afterEach` و`await i18nReady` في `beforeAll`.
- [x] **5 — `tsconfig.json` يحمل `baseUrl` المهمل في TS6:** حُذف نهائياً وأُبقي `paths` نسبياً. **لا `ignoreDeprecations`** — migration للأمام لا إسكات.
- [x] **6 — `initImmediate` غير موجود في أنواع i18next المثبت:** حُذف، وتحوّلت التهيئة إلى **وعد جاهزية مُصدَّر `i18nReady`** تنتظره الاختبارات.

### النتيجة النهائية
- [x] **6/6 ملفات اختبار · 25/25 اختباراً · lint/typecheck نظيفان · CI أخضر** (بتقرير المالك 2026-12-09).
- [x] **بوابة G3 مُحقَّقة** (AD01 + AD02 بأدلة تشغيل فعلية). **الوسم `gate-G3` بعد دمج هذا التوثيق.**
- [x] **§2 في `PROJECT_CONTEXT` مكتمل** من `package.json` النهائي المرفق (2026-12-09): **26 حزمة** — 7 dependencies + 19 devDependencies ⇒ **A14 مُغلق**. وما لا يعلنه الملف (إصدار npm · Node الدقيق) موثّق في §2.3 بلا اختراع.
- [ ] **لا مكوّنات shadcn** (AD05) · **لا E2E حقيقي** (AD28) · **لا تحقق متصفحات** (AD29).

---

## الدروس المُلزِمة (موروث من azib-mobile + خاص بـAdmin)

### العمليات
- [ ] **في ADXX.0 تُطلب كل الملفات التي ستُمسّ فعلاً**، لا ملفات الجزء الأول فقط. وعلى المالك مطابقة القائمتين قبل الاعتماد.
- [ ] **سقف 3 أجزاء**؛ أي نقص يُعلن بنداً مفتوحاً في نفس الرد.
- [ ] **فصل الكود عن التوثيق:** رد الكود بلا وثائق؛ رد التوثيق بعد CI أخضر.
- [ ] **لا ادعاء نجاح غير مُشغَّل**؛ النتائج يجلبها المالك.

### التبعيات والأدوات (جديد من AD02)
- [ ] **لا تثبيت غير محدد الجيل مع peer deps حساسة** — ثبّت الجيل المتوافق صراحةً.
- [ ] **ارفع `package.json`/`lock` الناتجين من التثبيت**، لا النسخة الأولية.
- [ ] **TS6 يرفض `baseUrl` المهمل** — احذفه إن كان `paths` نسبياً، ولا تُسكت التحذير.
- [ ] **خيار غير موجود في أنواع المكتبة المثبتة يُحذف** ويُستبدل بواجهة صريحة (وعد جاهزية)، لا يُمرَّر على أمل.

### الاختبارات والفاحصات (جديد من AD02)
- [ ] **فاحص يفحص اختباراته نفسها قد يفشل على fixtures مقصودة** — افحص مصدر الإنتاج فقط.
- [ ] **اختبارات DOM تحتاج `cleanup`**، واختبارات i18n تحتاج **جاهزية صريحة**.
- [ ] **استخراج جسم معالج بعدّ الأقواس** لا regex بسيط — يلتقط TODO المتداخل.
- [ ] **أي خطر مُعلَن يستطيع إسقاط مجموعة فهو حاجز**، لا «مراقبة».

### الصدق والدقة
- [ ] **لا تستشهد بملف لم يُرسل** ولا تدّعِ وجود استيراد لم تقرأه.
- [ ] **مسار الملف يُؤخذ من الشجرة/الحزمة المرسلة لا من الذاكرة.**
- [ ] **البراميل والجداول تُعدَّل بإضافة/تغيير صف محدد + مقارنة قبل/بعد.**
- [ ] **لا أرقام إصدارات مخترعة** — تُسجَّل من الملف النهائي أو من تشغيل فعلي.

### خاص بـAdmin
- [ ] **الواجهة ليست ضابط أمان:** كل فحص بصري يقابله RLS/Edge.
- [ ] **لا Service Role في المتصفح** ولا في حزمة البناء ولا في التخزين المحلي.
- [ ] **لا تعريف محلي للحالات** — المصدر `azib-contracts` حصراً.
- [ ] **Maker≠Checker وCOI يُفرضان في الخادم**، لا في الواجهة.
- [ ] **سجل التدقيق إلحاق فقط** — لا زر حذف ولا تعديل ولا واجهة لذلك.
- [ ] **JIT للـSuper Admin**: رفع مؤقت بسبب مُسجَّل، لا صلاحية دائمة.

---

## المعلّقات (لا يملك الوكيل اعتمادها)

| # | المجموعة | يحجب |
|---|---|---|
| 1 | تشكيل اللجنة والنصاب وقاعدة الأغلبية | AD12 |
| 2 | كتالوج أسباب القرار | AD11 · AD12 |
| 3 | نطاقات التقييم | AD11 · AD12 |
| 4 | سياسة التصدير | AD21 |
| 5 | مهلة الخمول | AD07 · AD27 |
| 6 | الاحتفاظ بالبيانات | AD23 · AD27 |
| 7 | الأدوار المطلوبة للمؤسسة | AD08 · AD25 |

**التفاصيل كاملة في `docs/PRODUCT_POLICIES.md`.** لا قيمة افتراضية معتمدة، ولا رقم نهائي مخترع. **AD02 لم يُدخل أي قيمة سياسة.**

---

## بنود تقنية مفتوحة (في PROJECT_CONTEXT §8)

- [ ] **A2/A3** لا `azib-contracts` ولا `azib-backend` ⇒ AD03 وAD09/AD25.
- [ ] **A4/A10** القرارات البشرية والاحتفاظ.
- [ ] **A7** خطر انحراف الحالات ⇒ يُمنع بـAD03 (نسخ حرفي).
- [ ] **A9** لا تحقق متصفحات ⇒ AD29.
- [ ] **A11** مكوّنات shadcn ⇒ AD05 · **A12** Playwright E2E ⇒ AD28.
- [ ] **A13** اقتراح `isolate: false` — **ملاحظة أداء اختيارية، ليس بوابة**.
- [x] **A14 مُغلق** — §2 مكتمل من `package.json` النهائي (2026-12-09).

---

## بوابات التشابك

| البوابة | الشرط | الحالة |
|---|---|---|
| G1 | `azib-mobile` — M2 | **موجودة على التزام في azib-mobile** |
| G2 | `azib-mobile` — P17 Lite | **موجودة على التزام آخر في azib-mobile** |
| **G3** | **AD01 + AD02 بأدلة تشغيل فعلية** | **مُحقَّقة** — الوسم `gate-G3` يضعه المالك بعد دمج وثائق AD02 |
| G4 | AD03 (`azib-contracts`) | لم تُغلق — بعد AD03 |
