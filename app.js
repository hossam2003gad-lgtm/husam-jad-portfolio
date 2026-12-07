/**
 * HUSAM JAD — EDITORIAL PORTFOLIO
 * Bilingual Arabic (RTL) / English (LTR) with verified assets & zero-repetition architecture.
 */

const PROJECTS = [
  {
    id: "shat-academy",
    category: "platforms",
    featured: true,
    tag: { ar: "منصة مؤسسية وتعليمية", en: "Enterprise & EdTech Platform" },
    title: {
      ar: "منصة شات للتنمية والأكاديمية التدريبية (SHAT Platform & Academy)",
      en: "SHAT Development Platform & SHAT Academy"
    },
    previewImg: "assets/shat_company_home.png",
    link: "https://academy.shatcompany.com",
    secondaryLink: { url: "https://shatcompany.com", label: { ar: "موقع الشركة", en: "Company Site" } },
    github: null,
    desc: {
      ar: "منظومة ويب متكاملة تضم الموقع المؤسسي، الأكاديمية التدريبية، وبوابة العمليات الموحدة بـ 7 لغات و8 بوابات صلاحيات، مع مركز مالي محلي بالشيكل وشهادات موثقة بـ QR.",
      en: "Full-stack 7-locale ecosystem unifying the corporate website, SHAT Academy, and operations portal across 8 role-based workspaces, an ILS finance & installment hub, and QR-verifiable certificates."
    },
    tools: ["React 19", "TypeScript", "Node.js", "PostgreSQL 16", "Redis", "Docker"],
    gallery: [
      { src: "assets/shat_company_home.png", caption: { ar: "الواجهة المؤسسية لشركة شات للتنمية والتطوير", en: "SHAT Development & Growth Corporate Homepage" } },
      { src: "assets/shat_academy_catalog.png", caption: { ar: "كتالوج الحقائب والبرامج التدريبية في شات أكاديمي", en: "SHAT Academy Training Catalog" } },
      { src: "assets/shat_academy_detail.png", caption: { ar: "صفحة تفاصيل البرنامج وطلب الالتحاق", en: "Program Specification & Enrollment Flow" } }
    ],
    details: {
      ar: `
        <h4>البنية المؤسسية لمنصة شات وشات أكاديمي</h4>
        <p>تجمع المنظومة بين الواجهة التعريفية للشركة (<bdi dir="ltr">shatcompany.com</bdi>) والأكاديمية التدريبية (<bdi dir="ltr">academy.shatcompany.com</bdi>) وبوابة العمليات الداخلية في تطبيق إنتاجي موحد.</p>
        <ul>
          <li><strong>تجربة متعددة اللغات:</strong> دعم أصيل لـ 7 لغات بينها العربية (<bdi dir="ltr">RTL</bdi>) والإنجليزية والفرنسية.</li>
          <li><strong>المركز المالي بالشيكل:</strong> متابعة التحويلات البنكية والمحافظ المحلية (<bdi dir="ltr">PalPay, Jawwal Pay, Reflect</bdi>) وخطط الأقساط ودفتر قيود محمي.</li>
          <li><strong>إدارة الدورات والشهادات:</strong> جدولة المحاضرات، تذكيرات تلقائية قبل 24 ساعة، وشهادات رقمية موثقة عبر رمز <bdi dir="ltr">QR</bdi>.</li>
          <li><strong>الروابط الرسمية:</strong> <a href="https://shatcompany.com/" target="_blank" rel="noopener"><bdi dir="ltr">shatcompany.com</bdi></a>، <a href="https://academy.shatcompany.com" target="_blank" rel="noopener"><bdi dir="ltr">academy.shatcompany.com</bdi></a>، <a href="https://www.linkedin.com/in/shat-development-6aa610442/" target="_blank" rel="noopener">LinkedIn (<bdi dir="ltr">shat-development-6aa610442</bdi>)</a>، <a href="https://www.instagram.com/shat.ps/" target="_blank" rel="noopener">Instagram (<bdi dir="ltr">@shat.ps</bdi>)</a>، و<a href="https://www.facebook.com/shat.development.growth" target="_blank" rel="noopener">Facebook (<bdi dir="ltr">shat.development.growth</bdi>)</a>.</li>
        </ul>
      `,
      en: `
        <h4>Architecture of SHAT Platform & SHAT Academy</h4>
        <p>Built as a unified production ecosystem powering the corporate site (<bdi dir="ltr">shatcompany.com</bdi>), training academy (<bdi dir="ltr">academy.shatcompany.com</bdi>), and internal operations portal.</p>
        <ul>
          <li><strong>7-Locale Native Experience:</strong> Crafted localization across Arabic (RTL), English, French, Spanish, Italian, German, and Turkish.</li>
          <li><strong>Localized ILS Finance Hub:</strong> Bank transfer and local wallet receipt verification (<bdi dir="ltr">PalPay, Jawwal Pay, Reflect</bdi>), installment tracking, and immutable ledger records.</li>
          <li><strong>Academy & QR Certification:</strong> Cohort scheduling, automated 24-hour reminders, trainer evaluations, and QR-verifiable digital certificates.</li>
          <li><strong>Official Web &amp; Social Links:</strong> <a href="https://shatcompany.com/" target="_blank" rel="noopener">shatcompany.com</a>, <a href="https://academy.shatcompany.com" target="_blank" rel="noopener">academy.shatcompany.com</a>, <a href="https://www.linkedin.com/in/shat-development-6aa610442/" target="_blank" rel="noopener">LinkedIn (shat-development-6aa610442)</a>, <a href="https://www.instagram.com/shat.ps/" target="_blank" rel="noopener">Instagram (@shat.ps)</a>, and <a href="https://www.facebook.com/shat.development.growth" target="_blank" rel="noopener">Facebook (shat.development.growth)</a>.</li>
        </ul>
      `
    }
  },
  {
    id: "lotus-store",
    category: "ecommerce",
    tag: { ar: "تجارة إلكترونية و CMS", en: "E-Commerce & Admin CMS" },
    title: {
      ar: "متجر زهور اللوتس الإلكتروني (Lotus Flowers Store)",
      en: "Lotus Flowers Store — E-Commerce & Admin CMS"
    },
    previewImg: "assets/lotus_home.png",
    link: "https://lotus-flowers-store.vercel.app",
    github: "https://github.com/hossam2003gad-lgtm/lotus-flowers-store",
    desc: {
      ar: "متجر إلكتروني متكامل بواجهة تسوق تفاعلية، مساعد ذكي لاختيار الباقات، تتبع طلبات خطوة بخطوة، ولوحة تحكم لإدارة الأسعار ومناطق التوصيل مربوطة بـ Supabase.",
      en: "Custom floral e-commerce storefront featuring an interactive gift finder, multi-stage order tracking, mobile payment verification, and an administrative CMS backed by Supabase."
    },
    tools: ["JavaScript ES6+", "Supabase", "Admin CMS", "Vercel"],
    gallery: [
      { src: "assets/lotus_home.png", caption: { ar: "الواجهة الرئيسية وسلايدر العروض", en: "Storefront Hero & Editorial Showcase" } },
      { src: "assets/lotus_catalog.png", caption: { ar: "كتالوج الباقات والتصفية المتقدمة", en: "Interactive Product Catalog & Filters" } },
      { src: "assets/lotus_admin.png", caption: { ar: "لوحة تحكم المدير ومؤشرات الطلبات", en: "Admin CMS & Order Management" } },
      { src: "assets/lotus_order_tracking.png", caption: { ar: "نظام تتبع الطلبات خطوة بخطوة", en: "Multi-Stage Order Tracking" } }
    ],
    details: {
      ar: `
        <h4>التصميم وتجربة التسوق</h4>
        <p>تم تطوير المتجر ليجمع بين سلاسة تصفح الباقات ووضوح إدارة الطلبات والمخزون من لوحة تحكم واحدة.</p>
        <ul>
          <li><strong>رحلة شراء ميسرة:</strong> مساعد اختيار الهدية حسب المناسبة والميزانية، ومشاركة سريعة عبر واتساب.</li>
          <li><strong>إدارة المناطق والطلبات:</strong> تعديل رسوم التوصيل لكل منطقة وتتبع حالة التنفيذ حتى التسليم.</li>
        </ul>
      `,
      en: `
        <h4>Storefront UX & Back-Office CMS</h4>
        <p>Engineered to combine streamlined product discovery with practical order and delivery-zone administration.</p>
        <ul>
          <li><strong>Guided Shopping Flow:</strong> Interactive occasion-based gift finder and direct WhatsApp sharing.</li>
          <li><strong>Live Operations CMS:</strong> Dynamic delivery-zone pricing, SKU management, and order lifecycle tracking.</li>
        </ul>
      `
    }
  },
  {
    id: "alphora-trading",
    category: "finance",
    tag: { ar: "منصة أصول رقمية ودفاتر قيود", en: "Digital-Asset Ledger Platform" },
    title: {
      ar: "منصة ALPHORA TRADING للأصول الرقمية",
      en: "ALPHORA TRADING — Digital-Asset Subscription & Ledger"
    },
    previewImg: "assets/alphora_hero.png",
    link: "https://alphora-trading.vercel.app/",
    github: null,
    desc: {
      ar: "منصة اشتراكات تتحقق آلياً من تحويلات BEP20 USDT على شبكة BNB Smart Chain مع دفتر قيود يومي، مصادقة ثنائية 2FA، وسجلات تدقيق محمية.",
      en: "Subscription and ledger platform with automated on-chain BEP20 USDT deposit verification on BNB Smart Chain, scheduled daily ledger snapshots, and TOTP 2FA."
    },
    tools: ["Next.js 15", "TypeScript", "BNB Smart Chain", "TOTP 2FA", "Vercel"],
    gallery: [
      { src: "assets/alphora_hero.png", caption: { ar: "الواجهة الرئيسية لمنصة Alphora Trading", en: "Alphora Trading Landing Overview" } },
      { src: "assets/alphora_plans.png", caption: { ar: "خطط الاشتراك وآلية التحقق والقيود اليومية", en: "Subscription Tiers & Ledger Workflow" } },
      { src: "assets/alphora_deposit.png", caption: { ar: "بوابة التحقق من إيداعات BEP20 USDT", en: "BEP20 USDT Deposit Verification" } }
    ],
    details: {
      ar: `
        <h4>آلية التحقق والضبط المحاسبي</h4>
        <ul>
          <li><strong>قراءة التحويلات على الشبكة:</strong> مطابقة إيداعات <bdi dir="ltr">BEP20 USDT</bdi> مع خطط الاشتراك المختارة.</li>
          <li><strong>حماية الحسابات:</strong> مصادقة ثنائية <bdi dir="ltr">RFC 6238 TOTP</bdi> ورمز سري للعمليات وسجل أحداث أمني.</li>
        </ul>
      `,
      en: `
        <h4>On-Chain Verification & Security Controls</h4>
        <ul>
          <li><strong>Automated Deposit Matching:</strong> Verifies <bdi dir="ltr">BEP20 USDT</bdi> transfers against user subscription plans.</li>
          <li><strong>Account Protection:</strong> <bdi dir="ltr">RFC 6238 TOTP</bdi> two-factor authentication, dedicated operation PIN, and event audit logs.</li>
        </ul>
      `
    }
  },
  {
    id: "albaraka-erp",
    category: "finance",
    tag: { ar: "نظام ERP ومحاسبة سحابية", en: "Cloud ERP & IFRS Accounting" },
    title: {
      ar: "نظام البركة المحاسبي السحابي (Al-Baraka ERP)",
      en: "Al-Baraka Cloud ERP & Accounting SaaS"
    },
    previewImg: null,
    schematic: {
      code: "ERP-CORE // IFRS",
      status: { ar: "منشور سحابياً", en: "Cloud SaaS" },
      nodes: ["Chart of Accounts", "Double-Entry Journals", "Inventory Ledger", "IFRS Reports"]
    },
    link: "https://erp-web-app-8jyb.vercel.app/",
    github: null,
    desc: {
      ar: "تطبيق محاسبة وتخطيط موارد سحابي يجمع شجرة الحسابات متعددة المستويات، قيود اليومية المتوازنة، حركة المخازن والفواتير، وإصدار القوائم المالية وفق معايير IFRS.",
      en: "Cloud ERP web application integrating a hierarchical chart of accounts, balanced double-entry journals, perpetual inventory tracking, and automated IFRS financial statements."
    },
    tools: ["Next.js", "React 19", "TypeScript", "PostgreSQL", "IFRS"],
    gallery: [],
    details: {
      ar: `
        <h4>الوحدات المحاسبية والتشغيلية</h4>
        <ul>
          <li><strong>دفتر الأستاذ العام:</strong> دليل حسابات شجري مع تحقق تلقائي من توازن القيود المدينة والدائنة.</li>
          <li><strong>المخازن والفواتير:</strong> مزامنة مباشرة بين فواتير البيع والشراء وأرصدة المستودعات والعملاء والموردين.</li>
          <li><strong>القوائم الختامية:</strong> توليد ميزان المراجعة وقائمة الدخل والميزانية العمومية بشكل منظم.</li>
        </ul>
      `,
      en: `
        <h4>Core Accounting & ERP Modules</h4>
        <ul>
          <li><strong>General Ledger:</strong> Hierarchical chart of accounts with automated debit/credit balancing checks.</li>
          <li><strong>Invoicing & Inventory:</strong> Direct synchronization between commercial invoices, warehouse stock, and sub-ledgers.</li>
          <li><strong>Financial Statements:</strong> Structured compilation of Trial Balance, P&L, and Balance Sheet reports.</li>
        </ul>
      `
    }
  },
  {
    id: "alpha-trading",
    category: "finance",
    tag: { ar: "أنظمة إدارة المخاطر الكمية", en: "Quantitative Risk Architecture" },
    title: {
      ar: "منصة ALPHA TRADING 305 لإدارة المخاطر الكمية",
      en: "ALPHA TRADING 305 — Quantitative Risk Governance Engine"
    },
    previewImg: null,
    schematic: {
      code: "QUANT-RISK // MT5",
      status: { ar: "نظام خاص", en: "Private System" },
      nodes: ["85% Allocation Cap", "8 Pre-Trade Gates", "MT5 Execution Bridge", "Isolated P&L Ledger"]
    },
    link: null,
    github: null,
    desc: {
      ar: "بنية برمجية متعددة الطبقات لإدارة المخاطر وتخصيص رأس المال بسقف 85% مع 8 بوابات فحص مسبقة، جسر تنفيذ مباشر مع MetaTrader 5، وعزل تام بين الحسابات الحقيقية والتجريبية.",
      en: "Multi-layered quantitative risk engine enforcing an 85% capital allocation cap, 8 pre-trade safety gates, direct MetaTrader 5 execution integration, and isolated live/demo double-entry P&L ledgers."
    },
    tools: ["Python", "FastAPI", "Next.js 15", "PostgreSQL", "MetaTrader 5", "Docker"],
    gallery: [],
    details: {
      ar: `
        <h4>الضوابط المعمارية وإدارة رأس المال</h4>
        <ul>
          <li><strong>محرك المخاطر:</strong> حساب حجم الصفقات حسب التقلبات والسيولة ضمن سقف تخصيص صارم 85% ومفتاح إيقاف فوري.</li>
          <li><strong>عزل الحسابات:</strong> فصل كامل في دفتر القيود المزدوج بين الحسابات الحقيقية والتجريبية مع توثيق العمولات.</li>
        </ul>
      `,
      en: `
        <h4>Risk & Capital Governance Controls</h4>
        <ul>
          <li><strong>Pre-Trade Risk Gates:</strong> Volatility-aware position sizing capped at 85% capital allocation with an immediate kill switch.</li>
          <li><strong>Ledger Isolation:</strong> Strict double-entry P&L separation between live and demo accounts.</li>
        </ul>
      `
    }
  },
  {
    id: "english-academy",
    category: "platforms",
    tag: { ar: "منصة تعليمية ومعلم ذكي AI", en: "EdTech & AI Tutor Platform" },
    title: {
      ar: "الأكاديمية التفاعلية لتعلم الإنجليزية + المعلم الذكي AI",
      en: "Interactive Arabic-RTL English Learning Academy + AI Tutor"
    },
    previewImg: null,
    schematic: {
      code: "EDTECH // RTL-AI",
      status: { ar: "منشور على Vercel", en: "Live on Vercel" },
      nodes: ["Arabic-RTL Studio", "Adaptive Scheduler", "Multi-LLM AI Tutor", "Supabase RLS Sync"]
    },
    link: "https://hossam-english-academy.vercel.app",
    github: "https://github.com/hossam2003gad-lgtm/hossam-english-academy",
    desc: {
      ar: "منصة تعليمية تفاعلية باللغة العربية (RTL) لبناء الطلاقة الإنجليزية من A2 إلى B1/B2، تضم مجدول دراسة تكيفي، مشغل يوتيوب مقسّم بالمقاطع، ومعلم ذكي متعدد المزودين مع مزامنة Supabase.",
      en: "Arabic-first (RTL) interactive English learning academy (A2 to B1/B2) featuring an adaptive delay-rebalancing study scheduler, timestamped YouTube studio, multi-provider AI Tutor, and Supabase RLS sync."
    },
    tools: ["React", "TypeScript", "Vite", "Vercel Serverless", "Supabase"],
    gallery: [],
    details: {
      ar: `
        <h4>المميزات التعليمية والهندسية</h4>
        <ul>
          <li><strong>معلم ذكي متعدد المسارات:</strong> وسيط <bdi dir="ltr">/api/chat</bdi> على <bdi dir="ltr">Vercel</bdi> يدعم نماذج مجانية متعددة مع وضع عمل محلي دون اتصال.</li>
          <li><strong>خطة تكيّفية ومزامنة سحابية:</strong> إعادة جدولة تلقائية للمهام المتأخرة ومزامنة محمية بسياسات <bdi dir="ltr">Supabase RLS</bdi>.</li>
        </ul>
      `,
      en: `
        <h4>Learning Architecture & AI Tutor</h4>
        <ul>
          <li><strong>Resilient AI Tutor Proxy:</strong> Serverless <bdi dir="ltr">/api/chat</bdi> gateway routing across free LLM providers with an offline fallback tutor.</li>
          <li><strong>Adaptive Scheduler & Cloud Sync:</strong> Automatic delay rebalancing paired with per-user <bdi dir="ltr">Supabase RLS</bdi> persistence.</li>
        </ul>
      `
    }
  },
  {
    id: "husam-career-os",
    category: "platforms",
    tag: { ar: "جناح سطح مكتب وأتمتة ذكية", en: "Native Desktop Career & Automation Suite" },
    title: {
      ar: "Husam Career OS — منظومة إدارة المسار الوظيفي والأتمتة",
      en: "Husam Career OS — Native Desktop Career & Automation Suite"
    },
    previewImg: null,
    schematic: {
      code: "DESKTOP // PY-MCP",
      status: { ar: "منظومة محلية", en: "Local Suite" },
      nodes: ["PySide6 + FastAPI", "ATS & Copy Hygiene", "ReportLab PDF Engine", "WhatsApp MCP"]
    },
    link: null,
    github: null,
    desc: {
      ar: "تطبيق سطح مكتب ويب محلي يوحّد استكشاف الفرص الوظيفية، تقييم التوافق (ATS)، توليد ملفات السيرة الذاتية والبورتفوليو PDF، والأتمتة المساعدة عبر Playwright وتكامل WhatsApp MCP.",
      en: "Local-first PySide6 desktop and FastAPI suite unifying bilingual job discovery, ATS scoring, ReportLab CV & Portfolio PDF synthesis, assisted Playwright workflows, and WhatsApp MCP alerts."
    },
    tools: ["Python", "PySide6", "FastAPI", "SQLite", "Playwright", "WhatsApp MCP"],
    gallery: [],
    details: {
      ar: `
        <h4>بنية التشغيل المحلية والرقابة البشرية</h4>
        <ul>
          <li><strong>واجهة سطح مكتب أصلية:</strong> مبنية بـ <bdi dir="ltr">PySide6</bdi> فوق خادم <bdi dir="ltr">FastAPI</bdi> وقاعدة بيانات <bdi dir="ltr">SQLite</bdi> مع فحوصات صارمة لجودة النصوص.</li>
          <li><strong>أتمتة مسؤولة:</strong> توقف آمن عند بوابات التحقق وإشعارات فورية عبر <bdi dir="ltr">WhatsApp MCP</bdi> قبل أي إرسال نهائي.</li>
        </ul>
      `,
      en: `
        <h4>Local-First Architecture & Human-in-the-Loop Controls</h4>
        <ul>
          <li><strong>Native Desktop Shell:</strong> <bdi dir="ltr">PySide6</bdi> workstation powered by <bdi dir="ltr">FastAPI</bdi>, <bdi dir="ltr">SQLite</bdi>, and automated copy-hygiene validation.</li>
          <li><strong>Assisted Execution:</strong> Safe Playwright pauses on authentication/verification gates with real-time <bdi dir="ltr">WhatsApp MCP</bdi> notifications.</li>
        </ul>
      `
    }
  }
];

// [AUTO-SYNC:MARKETING-PROJECTS-START]
// [AUTO-SYNC:MARKETING-PROJECTS-END]

const PRACTICE_AREAS = [
  {
    num: "01",
    title: { ar: "المحاسبة المالية ومعايير IFRS", en: "Corporate Accounting & IFRS" },
    desc: {
      ar: "إدارة الدفاتر المحاسبية والتسويات البنكية والرقابة الداخلية للشركات والمشاريع الإغاثية.",
      en: "Full-cycle general ledger bookkeeping, bank reconciliations, and internal controls for commercial and NGO operations."
    },
    points: [
      { ar: "إعداد القوائم الختامية وموازين المراجعة وفق IFRS", en: "IFRS-compliant financial statements & trial balances" },
      { ar: "مذكرات التسوية البنكية ومتابعة الذمم والعهد", en: "Monthly bank reconciliations, payables & petty cash" },
      { ar: "إدارة مسيرات الأجور والمشتريات وتقارير المانحين", en: "Payroll administration, procurement & donor reporting" }
    ],
    tools: ["IFRS", "Al-Aseel ERP", "QuickBooks", "Excel VBA"]
  },
  {
    num: "02",
    title: { ar: "تطوير المنصات والأنظمة السحابية", en: "Full-Stack Web & Cloud ERP" },
    desc: {
      ar: "هندسة تطبيقات ويب متكاملة متعددة اللغات والصلاحيات مع قواعد بيانات علائقية محمية.",
      en: "Engineering multilingual web applications, role-based operational portals, and custom cloud ERP platforms."
    },
    points: [
      { ar: "بوابات صلاحيات متخصصة ولوحات تحكم إدارية", en: "Role-based operational portals & executive dashboards" },
      { ar: "أنظمة فواتير إلكترونية ومخازن وقيود محاسبية آلية", en: "Synchronized invoicing, inventory & automated ledgers" },
      { ar: "بناء واجهات برمجية سريعة وقواعد بيانات PostgreSQL", en: "REST APIs, PostgreSQL RLS, Redis & Docker stacks" }
    ],
    tools: ["React 19", "Next.js", "TypeScript", "FastAPI", "PostgreSQL"]
  },
  {
    num: "03",
    title: { ar: "التجارة الإلكترونية ونمو المواقع", en: "E-Commerce & Growth Optimization" },
    desc: {
      ar: "بناء متاجر احترافية سريعة وتحسين تجربة المستخدم ومسارات التحويل وقياس الأداء.",
      en: "Building responsive e-commerce storefronts and optimizing conversion funnels, technical SEO, and analytics."
    },
    points: [
      { ar: "متاجر تفاعلية مع تتبع الطلبات وإدارة مناطق الشحن", en: "Interactive storefronts with live tracking & zone CMS" },
      { ar: "ربط بوابات الدفع المحلية والمحافظ الإلكترونية", en: "Local wallet & payment verification workflows" },
      { ar: "تحسين محركات البحث، سرعة التحميل، وأزرار التحويل", en: "Technical SEO, analytics pixels & conversion UX" }
    ],
    tools: ["Supabase", "Vercel", "Technical SEO", "Analytics & CRO"]
  }
];

const EXPERIENCE = [
  {
    period: "01/2026 - Present",
    role: { ar: "مطور ومهندس أنظمة متكاملة (Full-Stack Systems Architect)", en: "Full-Stack Systems Architect" },
    org: { ar: "شركة شات للتنمية والتطوير وشات أكاديمي — غزة", en: "SHAT Development & Growth Company — Gaza" },
    points: [
      {
        ar: "هندسة وبناء المنظومة المؤسسية والأكاديمية بـ 7 لغات و8 بوابات صلاحيات متخصصة (<bdi dir=\"ltr\">shatcompany.com</bdi> و<bdi dir=\"ltr\">academy.shatcompany.com</bdi>).",
        en: "Architected the 7-locale corporate and academy ecosystem across 8 role-based operational portals (shatcompany.com & academy.shatcompany.com)."
      },
      {
        ar: "تطوير المركز المالي بالشيكل والمحافظ الإلكترونية ودفتر القيود المحاسبي مع مسارات الشهادات الرقمية الموثقة برمز <bdi dir=\"ltr\">QR</bdi>.",
        en: "Engineered the localized ILS finance & installment hub with an immutable ledger and QR-verifiable cohort certification workflows."
      }
    ]
  },
  {
    period: "02/2026 - Present",
    role: { ar: "محاسب ومنسق مشتريات ولوجستيات", en: "Accountant & Procurement Coordinator" },
    org: { ar: "مطبخ الرمال الإغاثي — غزة", en: "Al-Rimal Relief Kitchen — Gaza" },
    points: [
      { ar: "إدارة طلبات الشراء، استدراج ومقارنة عروض الأسعار من الموردين، وتوثيق استلام الشحنات.", en: "Managed procurement requests, multi-vendor quotation comparisons, and delivery verification." },
      { ar: "تصفية العهد النقدية اليومية وضبط حركة المخزون الغذائي.", en: "Reconciled daily procurement petty cash funds and perpetual inventory logs." }
    ]
  },
  {
    period: "12/2025 - 02/2026",
    role: { ar: "محاسب الرواتب والعهد النقدية", en: "Payroll & Petty Cash Accountant" },
    org: { ar: "شركة أنغوس — غزة", en: "Angus Commercial Enterprise — Gaza" },
    points: [
      { ar: "إعداد مسيرات الأجور لأكثر من 40 عاملاً بنظام اليومية والساعة وضبط السلف والاستقطاعات.", en: "Processed payroll for 40+ daily and hourly staff including advances and deductions." },
      { ar: "تطبيق نظام الحضور والانصراف بالبصمة البيومترية بديلاً عن السجلات الورقية.", en: "Transitioned attendance tracking from manual sheets to biometric verification." }
    ]
  },
  {
    period: "07/2024 - 12/2024",
    role: { ar: "مساعد مالي وعمليات إنسانية", en: "Finance & Operations Assistant" },
    org: { ar: "مشاريع شراكة دولية (UNDP / DAI / CESVI)", en: "Humanitarian Partnerships (UNDP / DAI / CESVI)" },
    points: [
      { ar: "متابعة الصرف التشغيلي ومطابقته مع بنود الموازنات المعتمدة للجهات المانحة.", en: "Tracked operational grant expenditures against approved donor budget lines." },
      { ar: "دعم تقارير المراقبة والتقييم (MEAL) وحماية سرية بيانات المستفيدين.", en: "Supported MEAL reporting workflows while safeguarding beneficiary data confidentiality." }
    ]
  },
  {
    period: "11/2022 - Present",
    role: { ar: "محاسب ومسؤول السجلات المالية", en: "Corporate Accountant" },
    org: { ar: "مركز جاد — غزة", en: "Jad Center — Gaza" },
    points: [
      { ar: "إمساك الدفاتر اليومية على برنامج الأصيل الذهبي وإعداد التسويات البنكية ومطابقة الذمم.", en: "Maintained general ledger books in Golden Al-Aseel and executed periodic bank reconciliations." }
    ]
  },
  {
    period: "2022 - 2026",
    role: { ar: "بكالوريوس المحاسبة باللغة الإنجليزية", en: "BSc in Accounting (English Section)" },
    org: { ar: "الجامعة الإسلامية بغزة — كلية الاقتصاد والعلوم الإدارية", en: "Islamic University of Gaza — Faculty of Economics & Admin Sciences" },
    points: [
      { ar: "دراسة المعايير الدولية للتقارير المالية (IFRS)، التدقيق، ونظم المعلومات المحاسبية (AIS).", en: "Focused on IFRS financial reporting, corporate auditing, and Accounting Information Systems." }
    ]
  }
];

const CREDENTIALS = [
  { title: { ar: "المحاسب المالي المحترف (PFA)", en: "Professional Financial Accountant (PFA)" }, issuer: { ar: "دبلوم مهني معتمد", en: "Certified Diploma" } },
  { title: { ar: "النمذجة المالية و Excel VBA", en: "Financial Modeling & Excel VBA" }, issuer: { ar: "أتمتة التقارير المحاسبية", en: "Automated Reporting" } },
  { title: { ar: "معايير المراقبة والتقييم (MEAL)", en: "MEAL & Donor Accountability" }, issuer: { ar: "إدارة مشاريع المنظمات", en: "Humanitarian Grant Finance" } },
  { title: { ar: "قيادة العمل التطوعي والإداري", en: "Organizational & Field Leadership" }, issuer: { ar: "جمعية الشبان المسيحية — غزة", en: "YMCA Gaza" } }
];

const I18N = {
  ar: {
    pageTitle: "حسام جاد (Husam Jad) | استشاري أنظمة مالية ومطور منصات رقمية",
    pageDesc: "البورتفوليو التنفيذي لحسام جاد (Husam Jad): استشاري أنظمة مالية ومحاسبية (IFRS) ومطور منصات ويب سحابية وأنظمة ERP ومتاجر إلكترونية.",
    brandName: "حسام جاد",
    navWork: "الأعمال",
    navPractice: "مجالات العمل",
    navExperience: "المسار المهني",
    navContact: "تواصل",
    navCv: "CV",
    heroEyebrow: "متاح للمشاريع والاستشارات المختارة",
    heroName: "حسام جاد",
    heroRole: "استشاري أنظمة مالية ومطور منصات رقمية",
    heroBio: 'أجمع بين الخبرة العملية في المحاسبة المالية وإعداد التقارير وفق معايير <bdi dir="ltr">IFRS</bdi>، وبين هندسة وبناء المنصات الإنتاجية السحابية وأنظمة الـ <bdi dir="ltr">ERP</bdi> والمتاجر الإلكترونية من الفكرة حتى الإطلاق.',
    btnWork: "استعراض الأعمال",
    btnDownloadCv: "السيرة الذاتية PDF",
    btnDownloadCvShort: "CV PDF",
    btnDownloadPortfolio: "ملف الأعمال PDF",
    btnDownloadPortfolioShort: "Portfolio PDF",
    statExp: "سنوات خبرة مالية",
    statAudit: "تقارير مالية وتدقيق",
    statSystems: "أنظمة ومنصات إنتاجية",
    portraitCapName: "حسام جاد",
    portraitCapLoc: "محاسبة مالية وهندسة نظم",
    workEyebrow: "الأعمال والمنصات المختارة",
    workTitle: "أنظمة ومنصات في بيئة الإنتاج",
    workDesc: "مشاريع برمجية ومالية حقيقية تم تصميمها ونشرها لخدمة مؤسسات تعليمية وتجارية وأنظمة إدارة موارد.",
    filterAll: "الكل",
    filterPlatforms: "منصات ويب",
    filterEcommerce: "تجارة إلكترونية",
    filterFinance: "أنظمة مالية",
    filterMarketing: "تسويق رقمي",
    liveDemo: "زيارة الموقع",
    detailsBtn: "التفاصيل",
    codeBtn: "الكود",
    practiceEyebrow: "مجالات التخصص",
    practiceTitle: "ثلاث ركائز تجمع الدقة المالية بالتنفيذ البرمجي",
    expEyebrow: "المسار المهني والأكاديمي",
    expTitle: "الخبرات العملية والشهادات",
    contactEyebrow: "التواصل المباشر",
    contactTitle: "هل تبحثون عن ضبط مالي دقيق أو بناء منصة رقمية متكاملة؟",
    contactDesc: "متاح للاستشارات المحاسبية، تطوير أنظمة الـ ERP، وبناء المنصات والمتاجر الإلكترونية عالية التحويل.",
    btnEmail: "مراسلة عبر البريد",
    btnWhatsapp: "واتساب",
    btnCall: "اتصال",
    btnCopyEmail: "نسخ الإيميل",
    copySuccess: "تم نسخ البريد الإلكتروني husam.jad@outlook.com",
    footerText: "© 2026 حسام جاد (Husam Jad) — استشاري أنظمة مالية ومطور منصات رقمية."
  },
  en: {
    pageTitle: "Husam Jad | Financial Systems Consultant & Full-Stack Architect",
    pageDesc: "Executive portfolio of Husam Jad: Financial Systems Consultant (IFRS) and Full-Stack Architect building edtech platforms, cloud ERP, and custom e-commerce.",
    brandName: "Husam Jad",
    navWork: "Work",
    navPractice: "Practice",
    navExperience: "Experience",
    navContact: "Contact",
    navCv: "CV",
    heroEyebrow: "Available for Selected Engagements",
    heroName: "Husam Jad",
    heroRole: "Financial Systems Consultant & Full-Stack Architect",
    heroBio: "Bridging hands-on IFRS accounting and financial controls with full-stack engineering—building production edtech platforms, cloud ERP software, and custom e-commerce systems.",
    btnWork: "Selected Work",
    btnDownloadCv: "Download CV (PDF)",
    btnDownloadCvShort: "CV PDF",
    btnDownloadPortfolio: "Portfolio PDF",
    btnDownloadPortfolioShort: "Portfolio PDF",
    statExp: "Years Financial Experience",
    statAudit: "Reporting & Audit Controls",
    statSystems: "Production Systems & Platforms",
    portraitCapName: "Husam Jad",
    portraitCapLoc: "Finance & Systems Engineering",
    workEyebrow: "Selected Work",
    workTitle: "Production Platforms & Financial Systems",
    workDesc: "Real software and financial systems architected and deployed for educational institutions, retail brands, and enterprise operations.",
    filterAll: "All",
    filterPlatforms: "Web Platforms",
    filterEcommerce: "E-Commerce",
    filterFinance: "Finance & ERP",
    filterMarketing: "Marketing",
    liveDemo: "Live Site",
    detailsBtn: "Details",
    codeBtn: "Code",
    practiceEyebrow: "Practice Areas",
    practiceTitle: "Three Pillars Connecting Financial Rigor with Software Delivery",
    expEyebrow: "Career & Education",
    expTitle: "Experience & Credentials",
    contactEyebrow: "Direct Contact",
    contactTitle: "Looking for rigorous financial control or an end-to-end digital platform?",
    contactDesc: "Available for corporate accounting advisory, custom ERP engineering, and high-conversion web & e-commerce builds.",
    btnEmail: "Email Directly",
    btnWhatsapp: "WhatsApp",
    btnCall: "Call",
    btnCopyEmail: "Copy Email",
    copySuccess: "Copied husam.jad@outlook.com to clipboard.",
    footerText: "© 2026 Husam Jad — Financial Systems Consultant & Full-Stack Architect."
  }
};

let currentLang = localStorage.getItem("husam_portfolio_lang") || "ar";
let activeFilter = "all";
let lightboxGallery = [];
let lightboxIndex = 0;
let lightboxZoomed = false;
let revealObserver = null;

document.addEventListener("DOMContentLoaded", () => {
  setupLanguage();
  setupMobileDrawer();
  setupModal();
  setupLightbox();
  setupCopyEmail();
  applyLanguage(currentLang);
});

function setupLanguage() {
  const btn = document.getElementById("langToggleBtn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    currentLang = currentLang === "ar" ? "en" : "ar";
    localStorage.setItem("husam_portfolio_lang", currentLang);
    applyLanguage(currentLang);
  });
}

function applyLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = I18N[lang].pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", I18N[lang].pageDesc);

  const label = document.getElementById("langLabel");
  if (label) label.textContent = lang === "ar" ? "EN" : "عربي";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = I18N[lang][key];
    if (!val) return;
    if (key === "heroBio") el.innerHTML = val;
    else el.textContent = val;
  });

  renderFilters();
  renderProjects();
  renderPractice();
  renderExperience();
  renderCredentials();
  observeReveals();
}

function getNormalizedCategory(proj) {
  if (proj.category && ["platforms", "ecommerce", "finance", "marketing"].includes(proj.category)) {
    return proj.category;
  }
  if ((proj.id || "").startsWith("mkt-") || (proj.tag?.en || "").toLowerCase().includes("marketing")) {
    return "marketing";
  }
  return "platforms";
}

function renderFilters() {
  const wrap = document.getElementById("workFilters");
  if (!wrap) return;
  const hasMarketing = PROJECTS.some((p) => getNormalizedCategory(p) === "marketing");
  const filters = [
    { key: "all", label: I18N[currentLang].filterAll },
    { key: "platforms", label: I18N[currentLang].filterPlatforms },
    { key: "ecommerce", label: I18N[currentLang].filterEcommerce },
    { key: "finance", label: I18N[currentLang].filterFinance }
  ];
  if (hasMarketing) filters.push({ key: "marketing", label: I18N[currentLang].filterMarketing });

  wrap.innerHTML = filters.map((f) => `
    <button type="button" class="filter-pill ${activeFilter === f.key ? "active" : ""}" data-filter="${f.key}">${f.label}</button>
  `).join("");

  wrap.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      renderFilters();
      renderProjects();
      observeReveals();
    });
  });
}

function renderProjectVisual(proj) {
  if (proj.previewImg) {
    return `
      <div class="browser-frame" onclick="openProjectMedia('${proj.id}')" role="button" tabindex="0">
        <div class="browser-chrome">
          <div class="browser-dots"><span></span><span></span><span></span></div>
          <img src="${proj.previewImg}" alt="${proj.title[currentLang]}" class="browser-img" loading="eager">
        </div>
      </div>
    `;
  }
  const spec = proj.schematic || {
    code: "ARCHITECTURE",
    status: { ar: "إنتاج", en: "Production" },
    nodes: (proj.tools || []).slice(0, 4)
  };
  return `
    <div class="spec-canvas">
      <div class="spec-top">
        <span class="spec-code">${spec.code}</span>
        <span class="spec-status">${spec.status[currentLang]}</span>
      </div>
      <div class="spec-modules">
        ${spec.nodes.map((n) => `<div class="spec-node">${n}</div>`).join("")}
      </div>
    </div>
  `;
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  const visible = activeFilter === "all"
    ? PROJECTS
    : PROJECTS.filter((p) => getNormalizedCategory(p) === activeFilter);

  grid.innerHTML = visible.map((p) => {
    const isFeatured = Boolean(p.featured && activeFilter === "all");
    const toolsHtml = (p.tools || []).map((t) => {
      const label = typeof t === "object" ? t[currentLang] : t;
      return `<span class="tool-chip">${label}</span>`;
    }).join("");

    return `
      <article class="bezel-shell project-shell ${isFeatured ? "featured" : ""}" data-reveal>
        <div class="bezel-core project-core">
          ${renderProjectVisual(p)}
          <div class="project-body">
            <span class="project-tag">${p.tag[currentLang]}</span>
            <h3 class="project-title">${p.title[currentLang]}</h3>
            <p class="project-summary">${p.desc[currentLang]}</p>
            <div class="project-tools">${toolsHtml}</div>
            <div class="project-actions">
              ${p.link ? `
                <a href="${p.link}" target="_blank" rel="noopener" class="action-link">
                  <span>${I18N[currentLang].liveDemo}</span>
                  <svg class="icon-stroke icon-dir" viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg>
                </a>
              ` : ""}
              ${p.secondaryLink ? `
                <a href="${p.secondaryLink.url}" target="_blank" rel="noopener" class="action-btn">
                  <span>${p.secondaryLink.label[currentLang]}</span>
                </a>
              ` : ""}
              ${p.github ? `
                <a href="${p.github}" target="_blank" rel="noopener" class="action-btn">
                  <span>${I18N[currentLang].codeBtn}</span>
                </a>
              ` : ""}
              <button type="button" class="action-btn" onclick="openProjectModal('${p.id}')">${I18N[currentLang].detailsBtn}</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderPractice() {
  const grid = document.getElementById("practiceGrid");
  if (!grid) return;
  grid.innerHTML = PRACTICE_AREAS.map((area) => `
    <div class="bezel-shell" data-reveal>
      <div class="bezel-core practice-core">
        <span class="practice-num"><bdi dir="ltr">${area.num}</bdi></span>
        <h3 class="practice-title">${area.title[currentLang]}</h3>
        <p class="practice-desc">${area.desc[currentLang]}</p>
        <ul class="practice-points">
          ${area.points.map((pt) => `<li>${pt[currentLang]}</li>`).join("")}
        </ul>
        <div class="practice-tools">
          ${area.tools.map((t) => `<span class="tool-chip">${t}</span>`).join("")}
        </div>
      </div>
    </div>
  `).join("");
}

function renderExperience() {
  const container = document.getElementById("experienceLedger");
  if (!container) return;
  container.innerHTML = EXPERIENCE.map((item) => `
    <div class="exp-row" data-reveal>
      <div class="exp-period"><bdi dir="ltr">${item.period}</bdi></div>
      <div>
        <h3 class="exp-role">${item.role[currentLang]}</h3>
        <div class="exp-org">${item.org[currentLang]}</div>
        <ul class="exp-points">
          ${item.points.map((pt) => `<li>${pt[currentLang]}</li>`).join("")}
        </ul>
      </div>
    </div>
  `).join("");
}

function renderCredentials() {
  const strip = document.getElementById("credentialsStrip");
  if (!strip) return;
  strip.innerHTML = CREDENTIALS.map((c) => `
    <div class="cred-pill">
      <div class="cred-title">${c.title[currentLang]}</div>
      <div class="cred-issuer">${c.issuer[currentLang]}</div>
    </div>
  `).join("");
}

function observeReveals() {
  if (revealObserver) revealObserver.disconnect();
  const nodes = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    nodes.forEach((n) => n.classList.add("revealed"));
    return;
  }
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

  nodes.forEach((n) => {
    const rect = n.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      n.classList.add("revealed");
    } else {
      revealObserver.observe(n);
    }
  });
}

function setupMobileDrawer() {
  const btn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  if (!btn || !drawer) return;

  const toggle = (open) => {
    btn.classList.toggle("open", open);
    drawer.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  btn.addEventListener("click", () => toggle(!drawer.classList.contains("open")));
  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => toggle(false));
  });
}

function setupModal() {
  const overlay = document.getElementById("projectModal");
  const closeBtn = document.getElementById("modalCloseBtn");
  if (!overlay || !closeBtn) return;

  const close = () => {
    overlay.classList.remove("active");
    if (!document.getElementById("imageLightbox")?.classList.contains("active")) {
      document.body.style.overflow = "";
    }
  };

  closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("active") && !document.getElementById("imageLightbox")?.classList.contains("active")) {
      close();
    }
  });
}

window.openProjectModal = function(id) {
  const proj = PROJECTS.find((p) => p.id === id);
  if (!proj) return;
  const overlay = document.getElementById("projectModal");
  document.getElementById("modalTag").textContent = proj.tag[currentLang];
  document.getElementById("modalTitle").textContent = proj.title[currentLang];

  const gallery = proj.gallery || [];
  const galleryHtml = gallery.length ? `
    <div class="modal-gallery">
      ${gallery.map((g, i) => `
        <div class="modal-thumb" onclick="openLightboxAt('${proj.id}', ${i})">
          <img src="${g.src}" alt="${g.caption[currentLang]}">
          <div class="modal-thumb-cap">${g.caption[currentLang]}</div>
        </div>
      `).join("")}
    </div>
  ` : "";

  document.getElementById("modalContent").innerHTML = `${proj.details[currentLang]}${galleryHtml}`;
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
};

window.openProjectMedia = function(id) {
  const proj = PROJECTS.find((p) => p.id === id);
  if (!proj) return;
  if (proj.gallery && proj.gallery.length) {
    openLightboxAt(id, 0);
  } else if (proj.previewImg) {
    lightboxGallery = [{ src: proj.previewImg, caption: proj.title[currentLang] }];
    lightboxIndex = 0;
    renderLightbox();
  }
};

window.openLightboxAt = function(id, index) {
  const proj = PROJECTS.find((p) => p.id === id);
  if (!proj || !proj.gallery || !proj.gallery.length) return;
  lightboxGallery = proj.gallery.map((g) => ({ src: g.src, caption: g.caption[currentLang] }));
  lightboxIndex = index;
  renderLightbox();
};

function setupLightbox() {
  const lb = document.getElementById("imageLightbox");
  if (!lb) return;
  const close = () => {
    lb.classList.remove("active");
    lb.setAttribute("aria-hidden", "true");
    if (!document.getElementById("projectModal")?.classList.contains("active")) {
      document.body.style.overflow = "";
    }
  };

  document.getElementById("lightboxCloseBtn")?.addEventListener("click", close);
  document.getElementById("lightboxPrevBtn")?.addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lightboxNextBtn")?.addEventListener("click", () => stepLightbox(1));
  document.getElementById("lightboxZoomToggle")?.addEventListener("click", () => {
    lightboxZoomed = !lightboxZoomed;
    document.getElementById("lightboxImg")?.classList.toggle("zoomed", lightboxZoomed);
  });
  lb.addEventListener("click", (e) => {
    if (e.target === lb) close();
  });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("active")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") stepLightbox(document.documentElement.dir === "rtl" ? 1 : -1);
    if (e.key === "ArrowRight") stepLightbox(document.documentElement.dir === "rtl" ? -1 : 1);
  });
}

function stepLightbox(delta) {
  if (lightboxGallery.length <= 1) return;
  lightboxIndex = (lightboxIndex + delta + lightboxGallery.length) % lightboxGallery.length;
  renderLightbox();
}

function renderLightbox() {
  const lb = document.getElementById("imageLightbox");
  const img = document.getElementById("lightboxImg");
  const cap = document.getElementById("lightboxCaption");
  const counter = document.getElementById("lightboxCounter");
  const prev = document.getElementById("lightboxPrevBtn");
  const next = document.getElementById("lightboxNextBtn");
  if (!lb || !img) return;

  lightboxZoomed = false;
  img.classList.remove("zoomed");
  const item = lightboxGallery[lightboxIndex];
  img.src = item.src;
  img.alt = item.caption;
  cap.textContent = item.caption;

  const multi = lightboxGallery.length > 1;
  counter.textContent = `${lightboxIndex + 1} / ${lightboxGallery.length}`;
  counter.style.display = multi ? "inline" : "none";
  if (prev) prev.style.display = multi ? "inline-flex" : "none";
  if (next) next.style.display = multi ? "inline-flex" : "none";

  lb.classList.add("active");
  lb.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function setupCopyEmail() {
  const btn = document.getElementById("copyEmailBtn");
  const toast = document.getElementById("copyToast");
  if (!btn || !toast) return;
  btn.addEventListener("click", async () => {
    await navigator.clipboard.writeText("husam.jad@outlook.com");
    toast.textContent = I18N[currentLang].copySuccess;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3200);
  });
}
