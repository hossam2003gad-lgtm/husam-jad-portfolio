/**
 * HUSAM JAD — INSTITUTIONAL EXECUTIVE PORTFOLIO
 * Financial Accounting, Cloud ERP, Full-Stack Platforms & E-Commerce Solutions.
 * Fully Localized Bilingual Architecture (Arabic & English).
 */

const SERVICES = [
  {
    id: "corp-accounting",
    icon: "💼",
    tag: { ar: "محاسبة مالية وامتثال", en: "Financial Accounting & Compliance" },
    title: { ar: "إمساك الدفاتر المحاسبية وإعداد القوائم الختامية (IFRS)", en: "Corporate Bookkeeping & IFRS Financial Statements" },
    desc: {
      ar: "إدارة الدورة المحاسبية الكاملة للمنشآت والشركات التجارية وفق المعايير الدولية (IFRS). إعداد قيود اليومية، مذكرات التسوية البنكية الشهرية، مطابقة أرصدة العملاء والموردين، وضمان الجاهزية التامة للفحص والتدقيق القانوني.",
      en: "Full-cycle general ledger management for corporate entities compliant with IFRS standards. Encompassing double-entry journals, periodic bank reconciliations, accounts aging, and structured documentation for external audit readiness."
    },
    capabilities: [
      { ar: "إصدار الميزانية العمومية، قائمة الدخل، وميزان المراجعة آلياً", en: "Automated Balance Sheets, P&L Statements, and Trial Balances" },
      { ar: "تسويات بنكية دورية دقيقة مع بنك فلسطين (BOP) ومطابقة الحسابات", en: "Precise periodic reconciliations with Bank of Palestine (BOP)" },
      { ar: "ضبط الدورة المستندية والرقابة الداخلية لمنع الهدر المالي", en: "Documentary control and internal accounting governance" }
    ]
  },
  {
    id: "cloud-erp",
    icon: "☁️",
    tag: { ar: "هندسة نظم الـ ERP", en: "ERP Systems Architecture" },
    title: { ar: "تطوير وبناء أنظمة الـ ERP السحابية والمكتبية المخصصة", en: "Cloud ERP & Custom Accounting Software Engineering" },
    desc: {
      ar: "تصميم وهندسة برمجيات محاسبية متقدمة (كـ نظام البركة ERP) تربط الحسابات العامة، المخازن، المبيعات والمشتريات، والفواتير الإلكترونية في قاعدة بيانات سحابية موحدة ومحمية بقواعد أمان مشفرة.",
      en: "Custom architectural design and deployment of enterprise ERP platforms (such as Al-Baraka Cloud ERP), unifying general ledgers, perpetual inventory, electronic invoicing, and role-based permissions over cloud databases."
    },
    capabilities: [
      { ar: "شجرة حسابات مرنة متعددة المستويات مع تدقيق فوري لتوازن القيود", en: "Multi-tier hierarchical chart of accounts with automated balancing" },
      { ar: "ربط فوري بين الفواتير الإلكترونية وحركة المستودعات والأرصدة", en: "Direct synchronization between electronic invoices and warehouse stock" },
      { ar: "سلاسل تدقيق محاسبية مشفرة وسجلات تتبع غير قابلة للتلاعب", en: "Cryptographic audit trails and immutable transaction logging" }
    ]
  },
  {
    id: "ecommerce-web",
    icon: "🌐",
    tag: { ar: "حلول التجارة الإلكترونية", en: "E-Commerce & Digital Commerce" },
    title: { ar: "بناء وتطوير المتاجر الإلكترونية والمنصات الرقمية المخصصة", en: "Custom Enterprise E-Commerce & Web Platforms" },
    desc: {
      ar: "تطوير متاجر ومواقع إلكترونية احترافية فائقة السرعة للشركات والأنشطة التجارية (كـ متجر زهور اللوتس). واجهات تسوق تفاعلية، بوابات دفع إلكتروني، تتبع لحظي للطلبات، ولوحات تحكم إدارية شاملة (CMS).",
      en: "Engineering high-conversion, responsive e-commerce web applications (such as Lotus Flowers Store). Featuring interactive catalogs, mobile payment gateways, real-time multi-step order tracking, and administrative CMS suites."
    },
    capabilities: [
      { ar: "واجهات مستخدم فاخرة وسريعة متجاوبة مع كافة مقاسات الشاشات", en: "Bespoke, high-performance responsive interfaces across all devices" },
      { ar: "لوحة تحكم إدارية كاملة لإدارة الأسعار، مناطق الشحن، وتوليد SKUs", en: "Administrative CMS for pricing, dynamic delivery zones, and SKUs" },
      { ar: "ربط فوري مع قواعد بيانات سحابية سريعة وبوابات الدفع الإلكتروني", en: "Real-time cloud database integration and payment gateway pipelines" }
    ]
  },
  {
    id: "fintech-risk",
    icon: "⚡",
    tag: { ar: "أنظمة مالية وتداول كمي", en: "FinTech & Quant Engineering" },
    title: { ar: "أنظمة تدقيق الأصول الرقمية ومحركات إدارة المخاطر الكمية", en: "Digital-Asset Ledger & Quantitative Risk Governance" },
    desc: {
      ar: "بناء منصات التحقق المالي للأصول الرقمية (كـ Alphora Trading) وأنظمة إدارة المخاطر الكمية (كـ ALPHA TRADING 305) مع أسقف تخصيص صارمة، ربط مباشر مع خوادم التداول، ودفاتر قيود مالية مشفرة.",
      en: "Developing automated blockchain payment verification engines (Alphora Trading) and quantitative risk governance architectures (ALPHA TRADING 305), enforcing capital risk caps, direct execution bridges, and cryptographic ledger integrity."
    },
    capabilities: [
      { ar: "تحقق آلي من إيداعات BEP20 USDT على البلوكشين دون تدخل بشري", en: "Automated on-chain BEP20 USDT deposit ingestion and verification" },
      { ar: "بوابات أمان وحماية رأس مال بسقف تخصيص 85% ومفتاح إيقاف طوارئ", en: "Hard risk allocation caps (85%) with instantaneous kill switch" },
      { ar: "ربط مباشر لأوامر التداول وإدارة المحافظ مع خوادم MetaTrader 5", en: "Direct order execution bridge and portfolio telemetry with MetaTrader 5" }
    ]
  }
];

const PROJECTS = [
  {
    id: "shat-academy",
    tag: {
      ar: "منصات تعليمية ومؤسسية (Full-Stack)",
      en: "Enterprise EdTech & Operations Platform"
    },
    title: {
      ar: "منصة شات للتنمية والأكاديمية التدريبية (SHAT Platform & SHAT Academy)",
      en: "SHAT Development Platform & SHAT Academy — Enterprise EdTech Ecosystem"
    },
    previewImg: "assets/shat_academy.jpg",
    link: "https://academy.shatcompany.com",
    github: null,
    desc: {
      ar: "منظومة ويب مؤسسية متكاملة تخدم شركة شات للتنمية والتطوير (shatcompany.com) وأكاديمية شات التدريبية (academy.shatcompany.com) وبوابة العمليات الموحدة (portal.shatcompany.com). تضم تجربة متعددة اللغات بـ 7 لغات، 8 بوابات صلاحيات متخصصة، مركزاً مالياً محلياً متكاملاً بالشيكل والمحافظ الإلكترونية ودفتر قيود غير قابل للتعديل، إدارة كاملة للدفعات والشهادات الموثقة بـ QR، وتواصل داخلي مشفر.",
      en: "An integrated full-stack institutional ecosystem powering SHAT Development & Growth Company (shatcompany.com), SHAT Academy (academy.shatcompany.com), and the Unified Operations Portal (portal.shatcompany.com). Built with 7-locale support, 8 role-based operational portals, a localized finance & installment hub with an immutable accounting ledger, QR-verifiable cohort certification, and privacy-isolated internal messaging."
    },
    highlights: [
      { ar: "واجهة احترافية بـ 7 لغات، واستوديو بناء صفحات وقوالب بريد بدون كود (No-Code Studio)", en: "7-locale web experience with a drag-and-drop No-Code Page & Email Template Studio" },
      { ar: "مركز مالي متكامل بالشيكل مع التحقق من الإيصالات، الأقساط، ودفتر قيود محاسبي غير قابل للتعديل", en: "Localized ILS Finance Hub handling bank/wallet receipts, installment plans, and an immutable ledger" },
      { ar: "إدارة الدورات والشهادات الموثقة بـ QR، محادثات داخلية محمية، ومساعد ذكاء اصطناعي بثلاثة أنماط", en: "Cohort scheduling, QR-verifiable certificates, privacy-first messaging, and a 3-mode grounded AI suite" }
    ],
    tools: ["React 19 + TypeScript", "Vite 6 + Tailwind v4", "Node.js 22 + Express", "PostgreSQL 16 + Redis", "Docker & Nginx"],
    gallery: [
      { src: "assets/shat_academy.jpg", caption: { ar: "الواجهة التدريبية والمؤسسية لمنصة شات أكاديمي", en: "SHAT Academy & Institutional Training Showcase" } }
    ],
    details: {
      ar: `
        <h4>البنية المؤسسية والتقنية لمنصة شات وشات أكاديمي</h4>
        <p>تم تصميم وتطوير المنظومة لتجمع بين الموقع التعريفي للشركة، والأكاديمية التدريبية، وبوابة العمليات الداخلية والإدارة المالية في منصة إنتاجية واحدة عالية الأمان.</p>
        <h4>أبرز القدرات والوحدات المنجزة:</h4>
        <ul>
          <li><strong>تجربة عالمية بـ 7 لغات:</strong> دعم أصيل للغة العربية (RTL) والإنجليزية والفرنسية والإسبانية والإيطالية والألمانية والتركية.</li>
          <li><strong>8 بوابات تشغيلية حسب الصلاحيات:</strong> بوابات مخصصة للإدارة العليا والقبول، العمليات والمهام، إدارة الدورات، المالية والتحصيل، المدربين، المتدربين، البريد المؤسسي، وحوكمة المحتوى.</li>
          <li><strong>الأكاديمية والشهادات الموثقة:</strong> جدولة المحاضرات مع تذكيرات تلقائية قبل 24 ساعة، اختبارات وتقييمات، وإصدار شهادات رقمية قابلة للتحقق عبر QR.</li>
          <li><strong>المركز المالي والحوكمة:</strong> متابعة التحويلات البنكية والمحافظ المحلية (PalPay, Jawwal Pay, Reflect)، خطط الأقساط، وصرف مستحقات المدربين مع إرسال الإيصالات تلقائياً.</li>
        </ul>
      `,
      en: `
        <h4>Enterprise Architecture of SHAT Platform & SHAT Academy</h4>
        <p>Engineered as a unified production ecosystem bringing together corporate presence, academy cohort management, localized Palestinian financial workflows, and internal operations portals.</p>
        <h4>Core Modules & Capabilities:</h4>
        <ul>
          <li><strong>7-Locale Web Experience:</strong> Native localization across Arabic (default RTL), English, French, Spanish, Italian, German, and Turkish.</li>
          <li><strong>8 Role-Based Operational Portals:</strong> Dedicated workspaces for Executive Management, Department Operations, Cohort Administration, Finance & Receipts, Trainers, Trainees, Corporate Mail, and AI Governance.</li>
          <li><strong>SHAT Academy & QR Certification:</strong> In-person cohort scheduling with automated 24-hour reminders, trainer-controlled exams, evaluations, and QR-verifiable digital certificates.</li>
          <li><strong>Localized Finance Hub:</strong> Bank transfer and local wallet workflows (PalPay, Jawwal Pay, Reflect), installment plans, instructor payouts, and automated dual-channel receipt delivery.</li>
        </ul>
      `
    }
  },
  {
    id: "lotus-store",
    tag: {
      ar: "متاجر إلكترونية ومواقع احترافية",
      en: "E-Commerce & Web Architecture"
    },
    title: {
      ar: "منصة متجر زهور اللوتس للتجارة الإلكترونية (Lotus Flowers Store)",
      en: "Lotus Flowers Store — Enterprise E-Commerce Platform"
    },
    previewImg: "assets/lotus_home.png",
    link: "https://lotus-flowers-store.vercel.app",
    github: "https://github.com/hossam2003gad-lgtm/lotus-flowers-store",
    desc: {
      ar: "منصة تجارة إلكترونية فاخرة متكاملة تم بناؤها ونشرها سحابياً لمتجر زهور اللوتس (Lotus Flowers EG). تتضمن واجهة تسوق بمجلة تفاعلية، مساعد ذكي للهدايا، بوابة دفع إلكترونية بفودافون كاش، تتبع خطوة بخطوة للطلبات، ولوحة تحكم CMS كاملة لإدارة الأسعار ومناطق التوصيل وربط قاعدة بيانات Supabase.",
      en: "A comprehensive enterprise-grade e-commerce platform custom engineered and deployed for Lotus Flowers EG. Features an interactive editorial showcase, smart gift finder, mobile wallet payment pipeline, multi-stage order tracking, dynamic delivery zone pricing CMS, and a scalable cloud Supabase backend."
    },
    highlights: [
      { ar: "بناء وتطوير متاجر ومواقع إلكترونية احترافية مخصصة للشركات والأنشطة التجارية", en: "Custom end-to-end e-commerce and corporate website development" },
      { ar: "لوحة تحكم إدارية كاملة (CMS) لإدارة المنتجات، الطلبات، مناطق التوصيل، والموظفين", en: "Full-featured administrative CMS for products, order lifecycle, and delivery zones" },
      { ar: "نظام دفع سحابي وتتبع فوري للطلبات خطوة بخطوة مرتبط بقاعدة بيانات Supabase", en: "Integrated mobile wallet payment verification and live order tracking stepper" }
    ],
    tools: ["E-Commerce Architecture", "Supabase Cloud DB", "Vercel Deployment", "Admin CMS", "JavaScript / CSS"],
    gallery: [
      { src: "assets/lotus_home.png", caption: { ar: "الواجهة الرئيسية ومجلة العرض التفاعلية", en: "Storefront & Magazine Interactive Showcase" } },
      { src: "assets/lotus_catalog.png", caption: { ar: "كتالوج المنتجات وتصنيفات الباقات والهدايا", en: "Product Catalog & Multi-Variation Grid" } },
      { src: "assets/lotus_admin.png", caption: { ar: "لوحة تحكم المدير الشاملة ومؤشرات الأداء", en: "Executive Administrative CMS & Order Management" } },
      { src: "assets/lotus_order_tracking.png", caption: { ar: "نظام تتبع حالة الطلبات خطوة بخطوة", en: "Live Multi-Step Order Tracking Stepper" } }
    ],
    details: {
      ar: `
        <h4>الرؤية الهندسية والتجارية للمنصة</h4>
        <p>تم تصميم وتطوير متجر زهور اللوتس كنموذج رائد لبناء المتاجر والمواقع الإلكترونية الاحترافية التي تجمع بين فخامة تجربة المستخدم (UX) وقوة الإدارة التشغيلية والمحاسبية للمبيعات والمخزون.</p>
        <h4>المميزات التقنية والإدارية:</h4>
        <ul>
          <li><strong>تجربة تسوق متطورة:</strong> مساعد ذكي لاختيار الهدايا حسب المناسبة والميزانية، خيارات إهداء وتوصيل سري للمفاجآت، ومحفظة فودافون كاش مع رفع إشعارات التحويل.</li>
          <li><strong>لوحة تحكم إدارية شاملة (Admin CMS):</strong> تحكم لحظي في أسعار التوصيل حسب مناطق القاهرة والجيزة، توليد أكواد ذكية للباقات (SKUs)، ونظام متقدم لإلغاء وإعادة تنشيط الطلبات وتوثيق أسباب الإلغاء.</li>
          <li><strong>بنية سحابية موثوقة:</strong> ربط فوري مع قاعدة بيانات Supabase ونشر سحابي سريع ومستقر على منصة Vercel العالمية.</li>
        </ul>
      `,
      en: `
        <h4>Platform Vision & Engineering</h4>
        <p>Engineered as a showcase for high-conversion corporate web development, merging refined consumer UX with rigorous back-office operational and inventory controls.</p>
        <h4>Technical & Functional Highlights:</h4>
        <ul>
          <li><strong>Premium Consumer Journey:</strong> Interactive editorial slider, smart gift finder, surprise gifting workflow, and automated payment proof attachment.</li>
          <li><strong>Administrative Command Center:</strong> Real-time delivery zone pricing editor, smart SKU generation, comprehensive order cancellation audits, and revenue analytics.</li>
          <li><strong>Cloud Architecture:</strong> Real-time synchronization with Supabase relational database and automated edge deployment on Vercel.</li>
        </ul>
      `
    }
  },
  {
    id: "alphora-trading",
    tag: {
      ar: "منصات مالية رقمية وبلوكشين",
      en: "Digital Asset & FinTech Platform"
    },
    title: {
      ar: "منصة ALPHORA TRADING للأصول الرقمية وإدارة الاشتراكات",
      en: "ALPHORA TRADING — Digital-Asset Subscription & Accounting Platform"
    },
    previewImg: "assets/alphora_hero.png",
    link: "https://alphora-trading.vercel.app/",
    github: null,
    desc: {
      ar: "منصة متطورة لإدارة اشتراكات الأصول الرقمية والتحقق الآلي من إيداعات USDT (BEP20) على شبكة BNB Smart Chain. تتضمن دورات اشتراك VIP محددة المدة (18 يوماً)، محرك قيود محاسبية يومية مؤتمتة تسجل بدقة عند الساعة 00:00 بتوقيت دبي، وحماية أمنية مشفرة بـ PIN مخصص ومصادقة ثنائية RFC 6238 TOTP مع سجل تدقيق غير قابل للتعديل.",
      en: "An institutional digital-asset subscription and automated ledger infrastructure. Features structured 18-day VIP subscription tiers with automated on-chain BEP20 USDT deposit detection, immutable daily ledger postings recorded at 00:00 Asia/Dubai, and defense-in-depth security (Dedicated PIN, RFC 6238 TOTP 2FA, and cryptographic audit trails)."
    },
    highlights: [
      { ar: "تحقق آلي ولحظي من تحويلات BEP20 USDT عبر شبكة البلوكشين وتفعيل فوري للخطط", en: "Automated on-chain BEP20 USDT deposit detection and instant plan activation" },
      { ar: "محرك قيود دفترية يومية مؤتمت بدقة محاسبية عند 00:00 بتوقيت دبي", en: "Automated daily accounting ledger recorded immutably at 00:00 Asia/Dubai" },,
      { ar: "بنية أمنية متعددة الطبقات: رمز أمان مشفر 6 أرقام، مصادقة 2FA، وسجلات تدقيق IP", en: "Multi-layered security: 6-digit cryptographic PIN, 2FA, and immutable audit telemetry" }
    ],
    tools: ["Next.js 15", "TypeScript", "Tailwind CSS", "BNB Smart Chain (BEP20)", "Digital Asset Accounting", "Vercel"],
    gallery: [
      { src: "assets/alphora_hero.png", caption: { ar: "الواجهة الرئيسية ومؤشرات المنظومة المؤسسية للأصول الرقمية", en: "Institutional Digital-Asset Platform & Ledger Overview" } },
      { src: "assets/alphora_plans.png", caption: { ar: "باقات واشتراكات الـ VIP المحددة بـ 18 يوماً مع نسب العوائد", en: "Structured 18-Day VIP Subscription Tiers & Rates" } },
      { src: "assets/alphora_deposit.png", caption: { ar: "بوابة التحقق الآلي من إيداعات BEP20 USDT وعنوان التحويل الرسمي", en: "Automated BEP20 USDT Deposit Verification & Official Receiving Address" } }
    ],
    details: {
      ar: `
        <h4>الرؤية التقنية والمحاسبية لمنصة ALPHORA TRADING</h4>
        <p>تم بناء منصة Alphora Trading كبنية تحتية موثوقة لإدارة الاشتراكات في الأصول الرقمية، وتجمع بين دقة المعالجة المحاسبية للقيد المزدوج والتحقق الآلي من مدفوعات العملات المشفرة المستقرة (Tether USD).</p>
        <h4>الركائز التشغيلية والأمنية:</h4>
        <ul>
          <li><strong>التحقق الآلي من البلوكشين:</strong> مراقبة مستمرة لشبكة BNB Smart Chain لتأكيد وصول تحويلات BEP20 USDT ومطابقتها التلقائية مع حساب العميل والاشتراك المختار دون تدخل يدوي.</li>
          <li><strong>الحوكمة المحاسبية اليومية:</strong> تسجيل القيود اليومية في دفتر الأستاذ الرقمي عند الساعة 00:00 بتوقيت دبي مع حماية بالـ Snapshots لضمان ثبات العمليات وعدم التعديل الرجعي.</li>
          <li><strong>منظومة الأمان الدفاعية (Defense-in-Depth):</strong> رمز سري خاص للعمليات (Dedicated PIN)، مصادقة ثنائية RFC 6238، وسجل أحداث ومسار تدقيق شامل موثق بتوقيعات أمنية.</li>
        </ul>
      `,
      en: `
        <h4>Platform Vision & Architecture</h4>
        <p>Engineered as an institutional-grade digital-asset subscription and treasury platform, combining automated blockchain verification with deterministic double-entry accounting discipline.</p>
        <h4>Operational & Security Pillars:</h4>
        <ul>
          <li><strong>Automated On-Chain Ingestion:</strong> Continuous monitoring of the BNB Smart Chain network to verify BEP20 USDT transactions and activate tiers automatically.</li>
          <li><strong>Deterministic Ledger Management:</strong> Immutable daily ledger snapshots posted at 00:00 Asia/Dubai, ensuring permanent mathematical auditability.</li>
          <li><strong>Defense-in-Depth Security:</strong> Distinct 6-digit cryptographic PIN, RFC 6238 TOTP two-factor authentication, and IP-telemetry audit logging.</li>
        </ul>
      `
    }
  },
  {
    id: "albaraka-erp",
    tag: {
      ar: "أنظمة ERP وحلول محاسبية سحابية",
      en: "Cloud ERP & Accounting SaaS"
    },
    title: {
      ar: "نظام البركة المحاسبي والـ ERP السحابي للشركات (Al-Baraka Cloud ERP)",
      en: "Al-Baraka Cloud ERP & Enterprise Accounting Platform"
    },
    previewImg: "assets/albaraka_erp_dashboard.png",
    link: null, // Private licensed enterprise system
    github: null,
    desc: {
      ar: "نظام تخطيط موارد ومحاسبة سحابي متكامل (SaaS) طُوّر لخدمة المنشآت والشركات التجارية وفق متطلبات الرقابة المالية ونموذج شراكة سلطة النقد والمعايير الدولية (IFRS). يشمل شجرة حسابات متعددة المستويات، قيود يومية آلية، سندات قبض وصرف، فواتير إلكترونية متزامنة مع حركة المستودعات، وقوائم مالية ختامية مؤتمتة بالكامل مع قواعد بيانات PostgreSQL وسلاسل تدقيق مشفرة.",
      en: "A comprehensive enterprise cloud ERP and accounting SaaS platform developed for corporate financial governance, compliant with international financial reporting standards (IFRS) and national banking frameworks. Integrates multi-tier chart of accounts, automated journal entries, electronic invoicing, real-time inventory ledger, and instant financial statements backed by PostgreSQL and immutable audit trails."
    },
    highlights: [
      { ar: "إدارة الدورة المحاسبية الكاملة: قيود آلية، شجرة حسابات شجرية، وفواتير إلكترونية ومخازن", en: "Full accounting cycle: automated journals, multi-tier chart of accounts, electronic invoicing" },
      { ar: "إصدار فوري لميزان المراجعة، قائمة الدخل، والميزانية العمومية وفق معايير IFRS الدولية", en: "Instant generation of Trial Balance, Income Statement, and Balance Sheet (IFRS)" },
      { ar: "بنية SaaS سحابية آمنة تعتمد PostgreSQL RLS، سلاسل تدقيق محاسبية، وصلاحيات دقيقة للمستخدمين", en: "Secure cloud SaaS stack with PostgreSQL RLS, audit hash chains, and granular RBAC" }
    ],
    tools: ["PostgreSQL", "Cloud ERP SaaS Architecture", "IFRS Accounting Standards", "Financial Audit Trails", "Inventory Ledger"],
    gallery: [
      { src: "assets/albaraka_erp_dashboard.png", caption: { ar: "لوحة تحكم نظام البركة ERP: ملخص الميزانية العمومية، التدفقات النقدية، وشجرة الحسابات وجرد المخازن", en: "Al-Baraka Cloud ERP: Balance Sheet, Cash Flow KPIs, Chart of Accounts & Inventory Ledger" } }
    ],
    details: {
      ar: `
        <h4>الرؤية المؤسسية لنظام البركة المحاسبي (Al-Baraka ERP)</h4>
        <p>طُوّر نظام البركة ليكون حلاً محاسبياً وطنياً وسحابياً متكاملاً يعالج الفجوة المالية للشركات المتوسطة والصغيرة والمؤسسات الكبرى، مع توفير نموذج ترخيص واستخدام سحابي (SaaS) موثوق ومحمي قانونياً وتقنياً.</p>
        <h4>المكونات الوظيفية للنظام:</h4>
        <ul>
          <li><strong>إدارة الحسابات ودفتر الأستاذ:</strong> دليل حسابات شجري مرن، قيود يومية مع ضبط تلقائي للتوازن المحاسبي، وسندات صرف وقبض مرقمة تسلسلياً.</li>
          <li><strong>إدارة المبيعات والمشتريات والمخازن:</strong> فواتير بيع وشراء إلكترونية تؤثر فورياً على أرصدة المخزون وحسابات العملاء والموردين مع حساب تكلفة البضاعة المباعة (COGS).</li>
          <li><strong>التقارير والقوائم الختامية:</strong> إصدار تلقائي لميزان المراجعة بالمجاميع والأرصدة، قائمة الأرباح والخسائر، والميزانية العمومية، مع إمكانية التصدير والطباعة الرسمية.</li>
          <li><strong>الأمان والرقابة الداخلية:</strong> صلاحيات مستخدمين متعددة المستويات، نسخ احتياطي دوري، وسجل تدقيق (Audit Trail) يوثق كل عملية إدخال أو تعديل.</li>
        </ul>
      `,
      en: `
        <h4>Institutional Vision of Al-Baraka Cloud ERP</h4>
        <p>Engineered as a robust enterprise accounting platform bridging operational and reporting gaps for commercial enterprises, offering secure cloud SaaS deployment, regulatory alignment, and rigorous financial controls.</p>
        <h4>Core Operational Modules:</h4>
        <ul>
          <li><strong>General Ledger & Chart of Accounts:</strong> Flexible hierarchical account tree, automated balanced journal vouchers, and sequential receipt/payment vouchers.</li>
          <li><strong>Procurement, Sales & Inventory Engine:</strong> Electronic invoicing synchronized in real-time with perpetual inventory ledgers, accounts receivable/payable, and COGS calculations.</li>
          <li><strong>Automated Financial Statements:</strong> One-click generation of Trial Balance, Profit & Loss Statements, and Balance Sheet compliant with IFRS standards.</li>
          <li><strong>Internal Control & Data Governance:</strong> Multi-tiered RBAC, automated encrypted database backups, and immutable transaction audit logs.</li>
        </ul>
      `
    }
  },
  {
    id: "alpha-trading",
    tag: {
      ar: "الأنظمة الكمية وإدارة المخاطر",
      en: "Quantitative Financial Infrastructure"
    },
    title: {
      ar: "منصة التداول المؤسسي وإدارة المخاطر الكمية (ALPHA TRADING 305 / AIFOS-V4)",
      en: "ALPHA TRADING 305 / AIFOS-V4 — Institutional Quant & Risk Engine"
    },
    previewImg: "assets/alpha_dashboard_v4.png",
    link: null, // Strictly NO link for trading platform as requested
    github: null,
    desc: {
      ar: "نظام لإدارة المحافظ والمخاطر الكمية مبني بهندسة متعددة الطبقات ومنشور على خادم VPS أوروبي مخصص. يتضمن لوحة متابعة للسيولة والمخاطر، محرك إدارة مخاطر بسقف تخصيص 85% لرأس المال، وربط تنفيذ مباشر مع منصة MetaTrader 5 (MT5) مع عزل كامل بين الحسابات الحقيقية والتجريبية.",
      en: "A multi-layered quantitative risk-governance and trading platform deployed on a dedicated European VPS. Features real-time liquidity monitoring, a structured risk engine with an 85% capital allocation ceiling, and a direct execution bridge with MetaTrader 5 (MT5) enforcing strict isolation between live and demo accounts."
    },
    highlights: [
      { ar: "محرك مخاطر يفرض 8 بوابات فحص لحماية رأس المال بسقف تخصيص 85%", en: "Structured risk engine enforcing 8 safety gates and an 85% capital allocation ceiling" },
      { ar: "ربط تنفيذ مباشر للأوامر مع منصة MetaTrader 5 ومراقبة حالة الخادم", en: "Direct order execution bridge with MetaTrader 5 and live node telemetry" },
      { ar: "دفتر أستاذ مالي بالقيد المزدوج يفصل الحسابات الحقيقية والتجريبية بوضوح", en: "Double-entry financial ledger strictly isolating live vs. demo realized P&L" }
    ],
    tools: ["Next.js 15", "FastAPI (Async Python)", "PostgreSQL", "Redis", "MetaTrader 5", "Docker Stack"],
    gallery: [
      { src: "assets/alpha_dashboard_v4.png", caption: { ar: "قمرة قيادة التداول وإدارة السيولة والمخاطر الحية", en: "Live Institutional Trading & Capital Cockpit" } },
      { src: "assets/alpha_cockpit_v4.png", caption: { ar: "إدارة المحركات المتخصصة للأسواق المختلفة", en: "Multi-Engine Asset Coverage Navigation" } },
      { src: "assets/alpha_opportunities.png", caption: { ar: "جدول فحص وتصنيف الفرص الاستثمارية الكمية", en: "Autonomous Opportunities Scanner & Setup Ranking" } },
      { src: "assets/alpha_preflight_gate.png", caption: { ar: "بوابة التحقق المسبق من أمان الحسابات والتنفيذ", en: "Accounts Vault & Live Execution Preflight Gate" } },
      { src: "assets/alpha_mt5_node.png", caption: { ar: "عقدة تكامل وتنفيذ أوامر MetaTrader 5", en: "Windows MetaTrader 5 Execution Node Bridge" } },
      { src: "assets/alpha_vps_overview.png", caption: { ar: "نظرة عامة على حالة الخادم السحابي والحاويات", en: "VPS Production Stack & System Telemetry" } }
    ],
    details: {
      ar: `
        <h4>الهندسة المعمارية وإدارة رأس المال</h4>
        <p>تم بناء هذه المنصة لإدارة المحافظ والتحليل الكمي وإدارة المخاطر عبر عدة أسواق (Forex, Equities, Crypto, Commodities) مع التحقق المستمر من سلامة بيانات السوق والانضباط التنفيذي.</p>
        <h4>المكونات الأساسية للمنصة:</h4>
        <ul>
          <li><strong>محرك إدارة المخاطر (Risk Engine):</strong> فحص آلي للسيولة والتقلبات وتحديد أحجام الصفقات بما لا يتجاوز 85% من رأس المال مع مفتاح إيقاف طوارئ فوري.</li>
          <li><strong>محرك تنفيذ الأوامر (OMS Execution):</strong> إدارة دورة الأوامر وربط وقف الخسارة وجني الأرباح بشكل متكامل مع عقدة MetaTrader 5.</li>
          <li><strong>دفتر القيود المزدوج (P&L Double-Entry Ledger):</strong> تسجيل الأرباح والخسائر والعمولات ورسوم التبييت بدفتر محاسبي منضبط ومفصول بين الحسابات الحقيقية والتجريبية.</li>
        </ul>
      `,
      en: `
        <h4>Architecture & Capital Governance</h4>
        <p>Built to support multi-asset quantitative analysis and portfolio risk governance across Forex, Equities, Crypto, and Commodities with strict market-data validation and operational discipline.</p>
        <h4>Core System Modules:</h4>
        <ul>
          <li><strong>Risk Governance Engine:</strong> Volatility-adjusted position sizing, 8 pre-trade safety gates, an 85% allocation ceiling, and an immediate Kill Switch.</li>
          <li><strong>OMS Execution Pipeline:</strong> Structured order lifecycle with atomic SL/TP attachments bridged directly to MetaTrader 5 nodes.</li>
          <li><strong>Double-Entry Ledger:</strong> Realized vs. unrealized P&L segregation, commission auditing, and continuous hash-chained ledger integrity.</li>
        </ul>
      `
    }
  },
  {
    id: "erp-system",
    tag: {
      ar: "أنظمة مالية و ERP",
      en: "Financial ERP Systems"
    },
    title: {
      ar: "نظام الـ ERP المالي وإدارة الموارد المتقدم (Excel & VBA Enterprise)",
      en: "Enterprise Financial ERP System (Custom Excel & VBA Architecture)"
    },
    previewImg: "assets/alpha_cockpit_v4.png",
    link: null,
    github: null,
    desc: {
      ar: "نظام تخطيط موارد مؤسسية متكامل مبني برمجياً لربط كافة العمليات المحاسبية والمخزنية للشركات. يشمل شجرة حسابات متقدمة، قيود يومية آلية، مراقبة المخزون الدوري، فواتير المبيعات والمشتريات، وإصدار القوائم الختامية تلقائياً وفق معايير IFRS.",
      en: "An integrated enterprise resource planning system engineered via advanced Excel/VBA automation. Connects multi-tier chart of accounts, automated journal entries, inventory movements, sales/purchase invoicing, customer/supplier ledgers, and automated IFRS financial statements."
    },
    highlights: [
      { ar: "شجرة حسابات شجرية منظمة مع تحقق آلي من توازن القيود المحاسبية", en: "Structured chart of accounts with automated debit/credit balancing verification" },
      { ar: "ربط مباشر بين الفواتير وحركات المخازن وحسابات الموردين والعملاء", en: "Direct synchronization between invoices, inventory movements, and sub-ledgers" },
      { ar: "إصدار تلقائي لميزان المراجعة والميزانية العمومية وقائمة الدخل", en: "Automated compilation of Trial Balance, Balance Sheet, and Income Statement" }
    ],
    tools: ["Advanced Excel (VBA/Macros)", "Financial Modeling", "Chart of Accounts", "IFRS Compliance"],
    gallery: [],
    details: {
      ar: `
        <h4>الهدف المعماري والتنفيذي</h4>
        <p>تم بناء هذا النظام ليوفر للمؤسسات والشركات التجارية منصة مالية شاملة وسريعة ودقيقة تمسك الدفاتر وتوفر الرقابة الكاملة على التدفقات النقدية والمخزنية، مما يلغي الحاجة إلى برمجيات مكلفة وغير مرنة.</p>
        <h4>المكونات التشغيلية المفحوصة:</h4>
        <ul>
          <li><strong>دليل الحسابات ودفتر اليومية (Chart of Accounts & General Journal):</strong> تسجيل قيود اليومية بنظام القيد المزدوج مع تدقيق أوتوماتيكي للأخطاء.</li>
          <li><strong>إدارة المبيعات والمشتريات (Invoicing & Procurement):</strong> ربط الفواتير المباشر مع حركة المستودعات وحسابات العملاء.</li>
          <li><strong>تقارير القوائم الختامية (Financial Reports):</strong> توليد تلقائي للميزانية العمومية وقائمة الدخل وميزان المراجعة.</li>
        </ul>
      `,
      en: `
        <h4>Executive Purpose</h4>
        <p>Developed to provide commercial entities with an autonomous, accurate, and flexible financial platform. It delivers full internal control over cash flows and inventory without recurring software licensing overhead.</p>
        <h4>Core Operating Modules:</h4>
        <ul>
          <li><strong>Chart of Accounts & General Journal:</strong> Double-entry transaction recording with automated imbalance detection.</li>
          <li><strong>Sales & Procurement Invoicing:</strong> Direct synchronization between commercial invoices, warehouse inventory, and customer/vendor balances.</li>
          <li><strong>Automated Financial Statements:</strong> Instant compilation of Balance Sheets, Income Statements, and Trial Balances.</li>
        </ul>
      `
    }
  },
  {
    id: "alaseel-accounting",
    tag: {
      ar: "محاسبة مالية وتدقيق",
      en: "Corporate Bookkeeping & Audit"
    },
    title: {
      ar: "إدارة الدورة المحاسبية المتكاملة بنظام الأصيل الذهبي",
      en: "Full-Cycle Corporate Accounting & Audit Readiness (Golden Al-Aseel)"
    },
    previewImg: "assets/alpha_preflight_gate.png",
    link: null,
    github: null,
    desc: {
      ar: "إمساك الدفاتر المحاسبية وإدارة العمليات المالية لشركات ومراكز تجارية رائدة. شملت إعداد القيود اليومية، مذكرات تسوية البنوك مع بنك فلسطين، متابعة حسابات الذمم، وتجهيز القوائم المالية الجاهزة للتدقيق الخارجي.",
      en: "Hands-on corporate accounting and ledger management for established enterprises. Maintained primary books, executed monthly bank reconciliations with Bank of Palestine, managed receivables aging, and prepared audit-ready financial statements."
    },
    highlights: [
      { ar: "تطبيق معايير الرقابة الداخلية وإجراءات الصرف والتحصيل المستندي", en: "Enforced internal financial controls for expenditures and collections" },
      { ar: "إعداد مذكرات التسوية البنكية الشهرية بدقة كاملة مع بنك فلسطين", en: "Regular and precise monthly bank reconciliations with Bank of Palestine" },
      { ar: "جاهزية مستندية كاملة لإجراءات الفحص المالي والتدقيق المحاسبي", en: "Complete documentary controls supporting external audit review" }
    ],
    tools: [
      { ar: "برنامج الأصيل الذهبي", en: "Golden Al-Aseel ERP" },
      { ar: "بنك فلسطين (BOP)", en: "Bank of Palestine (BOP)" },
      { ar: "التسويات البنكية", en: "Bank Reconciliations" },
      { ar: "معايير IFRS", en: "IFRS Standards" }
    ],
    gallery: [],
    details: {
      ar: `
        <h4>نطاق المسؤوليات المحاسبية</h4>
        <p>الإشراف الشامل على الدورة المستندية ومراجعة الفواتير وأوامر الصرف والقبض وفق اللوائح الإدارية والمالية المعتمدة.</p>
        <ul>
          <li><strong>إعداد التسويات البنكية:</strong> مطابقة كشوف الحسابات المصرفية الصادرة عن بنك فلسطين مع دفاتر الأستاذ وحل أي معلقات بنكية.</li>
          <li><strong>متابعة الذمم والتحصيل:</strong> تدقيق أرصدة العملاء والموردين وإعداد موازين الأعمار لمتابعة التدفقات النقدية الداخلة.</li>
          <li><strong>تحليل الموازنات التقديرية:</strong> مقارنة المصروفات التشغيلية الفعلية مع الموازنات التقديرية (Budget vs Actual) لترشيد التكاليف.</li>
        </ul>
      `,
      en: `
        <h4>Accounting Scope & Execution</h4>
        <p>Full stewardship over transaction lifecycles, purchase vouchers, and payment receipts in compliance with organizational policies.</p>
        <ul>
          <li><strong>Bank Reconciliations:</strong> Reconciling bank statements from Bank of Palestine with general ledger entries and clearing discrepancies.</li>
          <li><strong>Receivables & Payables Management:</strong> Aging analysis for customer and vendor accounts to support healthy liquidity.</li>
          <li><strong>Budget vs. Actual Variance Analysis:</strong> Monitoring operational expenditures against departmental budgets to optimize spending.</li>
        </ul>
      `
    }
  },
  {
    id: "payroll-operations",
    tag: {
      ar: "إدارة الرواتب والعمليات",
      en: "Workforce Payroll & Operations"
    },
    title: {
      ar: "نظام إدارة كشوف أجور العمال والعهد النقدية التشغيلية",
      en: "Workforce Payroll & Petty Cash Operations Management"
    },
    previewImg: "assets/alpha_opportunities.png",
    link: null,
    github: null,
    desc: {
      ar: "إدارة كشوف الرواتب لأكثر من 40 عاملاً بنظام الأجر اليومي والساعي. شملت العمليات مراجعة ساعات العمل، احتساب السلف والخصومات، والمساهمة في التحول إلى نظام الحضور والانصراف بالبصمة البيومترية، وإدارة عهد المشتريات.",
      en: "Managed complex payroll operations for over 40 hourly and daily workers. Processed attendance, advances, and deductions, facilitated the transition to biometric fingerprint verification, and managed operational petty cash funds."
    },
    highlights: [
      { ar: "إدارة مسيرات الرواتب لأكثر من 40 عاملاً بدقة ونزاهة مستندية", en: "Payroll management for 40+ workers with high precision" },
      { ar: "تطبيق نظام البصمة الإلكترونية لضبط الدوام الفعلي وساعات العمل", en: "Implemented biometric attendance tracking" },
      { ar: "إدارة وتصفية العهد النقدية وتدقيق فواتير المشتريات والموردين", en: "Petty cash custody and purchase voucher auditing" }
    ],
    tools: [
      { ar: "إدارة الرواتب (Payroll)", en: "Workforce Payroll" },
      { ar: "البصمة البيومترية", en: "Biometric Timekeeping" },
      { ar: "إكسل المتقدم (VBA)", en: "Advanced Excel (VBA)" },
      { ar: "العهد النقدية", en: "Petty Cash Governance" }
    ],
    gallery: [],
    details: {
      ar: `
        <h4>الضبط المالي والإداري</h4>
        <p>تتطلب إدارة كشوف الرواتب للعمال اليوميين والساعيين دقة متناهية لضمان العدالة للموظفين وحماية موارد المؤسسة من أي هدر.</p>
        <ul>
          <li><strong>التحول لنظام البصمة:</strong> الانتقال من السجلات الورقية إلى جهاز البصمة البيومترية لمطابقة ساعات العمل الفعلية.</li>
          <li><strong>تصفية العهد النقدية:</strong> مراجعة فواتير الشراء اليومية والتأكد من مطابقتها للتسعيرات المعتمدة قبل الصرف.</li>
          <li><strong>سجلات الأجور والاستقطاعات:</strong> إعداد كشوف دورية واضحة وموثقة وجاهزة لمراجعة الإدارة المالية والتدقيق.</li>
        </ul>
      `,
      en: `
        <h4>Operational Stewardship</h4>
        <p>Managing hourly and daily workforce compensation requires continuous diligence to ensure payroll accuracy and institutional accountability.</p>
        <ul>
          <li><strong>Biometric Attendance Transition:</strong> Modernized timekeeping from manual paper sheets to fingerprint biometric devices.</li>
          <li><strong>Petty Cash Auditing:</strong> Reviewing and reconciling daily supplier receipts against approved price quotes.</li>
          <li><strong>Transparent Wage Ledgers:</strong> Formulating audit-compliant payroll summaries detailing gross pay, deductions, and net disbursements.</li>
        </ul>
      `
    }
  },
  {
    id: "ngo-finance",
    tag: {
      ar: "مالية المنظمات والمشاريع",
      en: "Humanitarian & NGO Finance"
    },
    title: {
      ar: "العمليات المالية للمشاريع الإنسانية وتقارير الجهات المانحة",
      en: "Humanitarian Project Finance, Procurement & Donor Reporting"
    },
    previewImg: "assets/alpha_mt5_node.png",
    link: null,
    github: null,
    desc: {
      ar: "متابعة وتوثيق العمليات المالية وسلاسل التوريد لمشاريع إنسانية بالشراكة مع هيئات دولية (UNDP / DAI / CESVI ومطبخ الرمال الإغاثي). استدراج عروض الأسعار المقارنة من الموردين، وإعداد التقارير المالية المتوافقة مع متطلبات المانحين.",
      en: "Field financial stewardship and procurement documentation for humanitarian relief initiatives (UNDP, DAI, CESVI, and community food kitchens). Handled multi-vendor quotation sourcing, expenditure verification, and donor-aligned financial reporting."
    },
    highlights: [
      { ar: "استدراج ومقارنة عروض الأسعار ومطابقة الشحنات الموردة بالمستندات", en: "Vendor quotation comparisons and receiving verification" },
      { ar: "تتبع الصرف التشغيلي والمطابقة مع الموازنات المعتمدة للمشاريع الإغاثية", en: "Expenditure tracking against approved grant budgets" },
      { ar: "الالتزام بمعايير المراقبة والتقييم (MEAL) والسرية التامة للبيانات", en: "Strict compliance with MEAL frameworks and data integrity" }
    ],
    tools: [
      { ar: "تقارير المانحين", en: "Donor Reporting" },
      { ar: "استدراج عروض الأسعار", en: "Quotation Sourcing" },
      { ar: "معايير MEAL", en: "MEAL Compliance" },
      { ar: "إدارة سلاسل التوريد", en: "Supply Chain Coordination" }
    ],
    gallery: [],
    details: {
      ar: `
        <h4>العمليات المالية في البيئات الإغاثية</h4>
        <p>العمل الميداني في القطاع الإنساني يتطلب أعلى مستويات الشفافية والانضباط المستندي لضمان وصول كل دولار إلى هدفه المخطط.</p>
        <ul>
          <li><strong>سلسلة التوريد والمشتريات:</strong> جمع عروض الأسعار من الموردين المعتمدين وإعداد جداول المقارنة الفنية والمالية.</li>
          <li><strong>مراقبة الموازنات المانحة:</strong> توثيق كافة المصروفات التشغيلية والإغاثية بما يتوافق مع شروط الجهات المانحة الدولية.</li>
          <li><strong>توثيق بيانات المستفيدين:</strong> صون سرية ونزاهة البيانات والمشاركة في إعداد تقارير المراقبة والتقييم الدورية.</li>
        </ul>
      `,
      en: `
        <h4>Humanitarian Finance Operations</h4>
        <p>Field financial coordination requires absolute transparency and comprehensive paper trails to ensure donor accountability.</p>
        <ul>
          <li><strong>Procurement Sourcing:</strong> Sourcing comparative quotations from vetted local vendors and drafting technical comparison sheets.</li>
          <li><strong>Grant Budget Monitoring:</strong> Documenting operational and emergency relief expenditures strictly aligned with donor covenants.</li>
          <li><strong>Beneficiary Data Integrity:</strong> Safeguarding confidential records while providing structured datasets for MEAL reviews.</li>
        </ul>
      `
    }
  }
];

const COMPETENCIES = [
  {
    icon: "💼",
    title: { ar: "الأنظمة والبرمجيات المحاسبية", en: "Accounting Systems & ERP Software" },
    skills: [
      { ar: "نظام البركة المحاسبي والـ ERP السحابي (Al-Baraka Cloud ERP)", en: "Al-Baraka Cloud ERP (Enterprise SaaS Architecture & Relational Ledger)" },
      { ar: "برنامج الأصيل الذهبي (Al-Aseel Golden Architecture)", en: "Al-Aseel Golden Accounting System (Full-Cycle Books & Audit Trails)" },
      { ar: "كويك بوكس أونلاين وزيرو المحاسبي (QuickBooks Online & Xero)", en: "QuickBooks Online & Xero Cloud Accounting Platforms" },
      { ar: "نظام ساب المؤسسي وإكسل المتقدم بـ VBA (SAP ERP & Excel Automation)", en: "SAP ERP Principles & Advanced Financial Modeling (VBA / Macros)" }
    ]
  },
  {
    icon: "📊",
    title: { ar: "الرقابة المالية والتدقيق (IFRS)", en: "Financial Controls & IFRS Reporting" },
    skills: [
      { ar: "إعداد القوائم الختامية وفق معايير (IFRS) الدولية بدقة متناهية", en: "IFRS-Compliant Financial Statements (Balance Sheet, P&L, Cash Flow)" },
      { ar: "إعداد مذكرات التسوية البنكية الدورية مع بنك فلسطين (BOP)", en: "Periodic Multi-Account Bank Reconciliations (Bank of Palestine - BOP)" },
      { ar: "مسك الدفاتر والدورة المستندية والرقابة الداخلية على الصرف", en: "Full General Ledger Bookkeeping, Document Cycles & Expenditure Controls" },
      { ar: "تحليل الانحرافات المالية وإدارة التدفقات النقدية والموازنات التقديرية", en: "Budget vs. Actual Variance Analysis, Cash Flow Telemetry & Cost Control" }
    ]
  },
  {
    icon: "🌐",
    title: { ar: "تطوير الويب والمتاجر والـ ERP", en: "Full-Stack Web, E-Commerce & ERP" },
    skills: [
      { ar: "بناء وتطوير المتاجر الإلكترونية الاحترافية المتكاملة (كـ متجر اللوتس)", en: "High-Conversion Custom E-Commerce Architectures (Lotus Store Engine)" },
      { ar: "تطوير منصات الأصول الرقمية والتحقق الآلي عبر البلوكشين (Alphora)", en: "Digital-Asset Ingestion & On-Chain BEP20 USDT Verification (Alphora)" },
      { ar: "ربط وإدارة قواعد البيانات السحابية العلائقية (PostgreSQL / Supabase)", en: "PostgreSQL & Supabase Cloud Relational Database Architecture (RLS)" },
      { ar: "لوحات التحكم الإدارية (CMS) وبوابات الدفع الإلكتروني وتتبع الطلبات", en: "Administrative CMS Dashboards, Multi-Step Steppers & Mobile Pay APIs" }
    ]
  }
];

const TIMELINE = [
  {
    type: "education",
    period: "2022 - 2026",
    role: { ar: "بكالوريوس محاسبة باللغة الإنجليزية (Accounting - English)", en: "Bachelor of Science in Accounting (English Section)" },
    org: { ar: "الجامعة الإسلامية بغزة (IUG) — كلية الاقتصاد والعلوم الإدارية | مرتبة الشرف", en: "Islamic University of Gaza (IUG) — Faculty of Economics & Admin Sciences | Honors Standing" },
    points: [
      { ar: "دراسة معمقة للمعايير الدولية للتقارير المالية (IFRS)، المحاسبة الإدارية، وتدقيق الحسابات المؤسسي.", en: "Rigorous curriculum in International Financial Reporting Standards (IFRS), Managerial Accounting, and Corporate Auditing." },
      { ar: "إنجاز أبحاث وتطبيقات عملية في نظم المعلومات المحاسبية (AIS) والنمذجة المالية المتقدمة.", en: "Conducted advanced research and projects in Accounting Information Systems (AIS) and quantitative financial modeling." }
    ]
  },
  {
    type: "work",
    period: "11/2022 - Present",
    role: { ar: "محاسب ومسؤول السجلات المالية", en: "Corporate Accountant & Financial Records Officer" },
    org: { ar: "مركز جاد (Jad Center) — غزة", en: "Jad Center — Commercial Operations" },
    points: [
      { ar: "إدخال القيود اليومية على برنامج الأصيل الذهبي والحفاظ على توثيق مالي متكامل لكافة المعاملات.", en: "Maintained complete general ledger transaction journals in Golden Al-Aseel with consistent monthly reconciliations." },
      { ar: "إعداد تقارير المصروفات ومتابعة الإيرادات مقابل الموازنات المعتمدة وإدارة الصندوق والسيولة.", en: "Formulated periodic expense reports, evaluated revenues against approved budgets, and managed daily treasury liquidity." },
      { ar: "متابعة تحصيل الرسوم وتنفيذ التسويات البنكية ومطابقة الحسابات الدورية مع البنوك.", en: "Executed regular bank reconciliations and verified customer/supplier ledger balances." }
    ]
  },
  {
    type: "work",
    period: "02/2026 - Present",
    role: { ar: "محاسب ومنسق مشتريات ولوجستيات", en: "Accountant & Procurement/Logistics Coordinator" },
    org: { ar: "مطبخ الرمال الإغاثي (Al-Rimal Kitchen) — غزة", en: "Al-Rimal Humanitarian Kitchen — Emergency Relief Operations" },
    points: [
      { ar: "إدارة طلبات الشراء، جمع عروض الأسعار المقارنة من الموردين، وتنسيق استلام الشحنات الغذائية.", en: "Managed procurement orders, collected and evaluated multi-vendor quotation comparison sheets, and verified shipments." },
      { ar: "إدارة العهد النقدية للمشتريات اليومية وتوثيق حركة المخزون بالتنسيق مع الفريق اللوجستي.", en: "Administered daily procurement petty cash funds and audited perpetual inventory movement ledgers." }
    ]
  },
  {
    type: "work",
    period: "07/2024 - 12/2024",
    role: { ar: "مساعد مالي وعمليات إنسانية", en: "Finance & Operational Program Assistant" },
    org: { ar: "مشاريع إنسانية بالشراكة مع هيئات دولية (UNDP / DAI / CESVI) — غزة", en: "Humanitarian Relief Initiatives (UNDP / DAI / CESVI Partnerships)" },
    points: [
      { ar: "تتبع النفقات التشغيلية للمشاريع الإغاثية ومطابقتها مع بنود الموازنات المعتمدة من الجهات المانحة.", en: "Tracked operational project expenditures against approved donor budget lines and grant frameworks." },
      { ar: "إعداد التقارير الدورية ودعم أنشطة المراقبة والتقييم (MEAL) مع الحفاظ التام على سرية البيانات.", en: "Supported Monitoring, Evaluation, Accountability and Learning (MEAL) reports while enforcing strict data confidentiality." }
    ]
  },
  {
    type: "work",
    period: "12/2025 - 02/2026",
    role: { ar: "محاسب ومسؤول كشوف الرواتب والعهد النقدية", en: "Workforce Payroll & Petty Cash Accountant" },
    org: { ar: "شركة أنغوس (Angus for Meat) — غزة", en: "Angus Commercial Enterprise" },
    points: [
      { ar: "إعداد مسيرات الأجور لأكثر من 40 عاملاً بنظام اليومية والساعة وضبط السلف والاستقطاعات بدقة.", en: "Processed comprehensive bi-weekly payroll for 40+ hourly and daily staff with precise deductions and advances." },
      { ar: "الإشراف على التحول الإلكتروني لنظام تسجيل الحضور والانصراف بالبصمة البيومترية.", en: "Spearheaded the organizational transition from manual timesheets to an electronic biometric fingerprint timekeeping system." }
    ]
  }
];

const CREDENTIALS = [
  {
    icon: "📜",
    title: { ar: "المحاسب المالي المحترف (PFA)", en: "Professional Financial Accountant (PFA)" },
    issuer: { ar: "دبلوم المحاسب المهني المعتمد", en: "Certified Professional Financial Accountant Diploma" },
    desc: { ar: "تغطية شاملة للمعايير المحاسبية الدولية، إمساك الدفاتر المتقدم، والرقابة المالية.", en: "Comprehensive mastery of IFRS standards, advanced ledger bookkeeping, and internal financial controls." }
  },
  {
    icon: "📈",
    title: { ar: "إكسل المتقدم والنمذجة المالية", en: "Advanced Financial Modeling & Excel" },
    issuer: { ar: "تطبيقات مالية وبرمجية متقدمة بـ VBA", en: "Advanced Financial Applications & VBA Automation" },
    desc: { ar: "بناء النماذج المالية المعقدة، تحليل الحساسية، والبرمجة النصية لأتمتة تقارير المحاسبة.", en: "Engineering complex financial models, sensitivity analysis, and VBA scripting for automated reporting." }
  },
  {
    icon: "🔍",
    title: { ar: "المراقبة والتقييم والتعلم (MEAL)", en: "MEAL Frameworks & NGO Financial Reporting" },
    issuer: { ar: "إدارة المشاريع الإنسانية والمانحين", en: "Humanitarian Grant Management & Accountability" },
    desc: { ar: "تطبيق معايير المساءلة، الشفافية المستندية، وإعداد التقارير المطابقة لمتطلبات المانحين.", en: "Implementing donor accountability covenants, audit-ready expenditure trails, and field monitoring." }
  },
  {
    icon: "🤝",
    title: { ar: "شهادة قيادة العمل الإداري والتطوعي", en: "Organizational Leadership & Field Management" },
    issuer: { ar: "جمعية الشبان المسيحية (YMCA Gaza)", en: "Young Men's Christian Association (YMCA Gaza)" },
    desc: { ar: "إدارة فرق العمل، تنسيق المبادرات المجتمعية، والتنظيم الميداني تحت الضغوط التشغيلية.", en: "Leading project teams, coordinating community relief, and managing operational field pressure." }
  }
];

const I18N = {
  ar: {
    pageTitle: "أ. حسام جاد (Husam Jad) | استشاري الأنظمة المالية والمحاسبية ومطور المنصات الرقمية",
    pageDesc: "البورتفوليو المؤسسي لحسام جاد (Husam Jad): محاسب مالي ومطور أنظمة ERP ومنصات تعليمية وتجارية سحابية متكاملة.",
    navServices: "الخدمات الاستشارية",
    navProjects: "المشاريع والأنظمة",
    navSkills: "الكفاءات والخبرات",
    navCareer: "المسار المهني",
    navCreds: "الشهادات والتعليم",
    navContact: "تواصل معي",
    heroStatus: "متاح للاستشارات المالية وبناء أنظمة الـ ERP والمنصات الرقمية",
    heroTitle: "أ. حسام جاد (Husam Jad) — استشاري الأنظمة المالية والمحاسبية ومطور المنصات الرقمية",
    heroDesc: "محاسب مالي ومطور حلول مالية ورقمية متكاملة. أجمع بين خبرة عملية تزيد عن 3 سنوات في إمساك الدفاتر المحاسبية، إعداد القوائم المالية الختامية وفق معايير (IFRS)، التسويات المصرفية، وإدارة مسيرات الأجور، وبين الهندسة البرمجية لبناء المنصات الأكاديمية والتجارية المتكاملة وأنظمة الـ ERP السحابية.",
    btnProjects: "استعراض المشاريع والأنظمة",
    btnDownloadCv: "📄 تحميل السيرة الذاتية (PDF)",
    btnDownloadCvShort: "📄 السيرة الذاتية (CV)",
    btnGithub: "GitHub",
    btnGithubProfile: "حساب GitHub",
    btnLinkedin: "LinkedIn",
    btnContact: "محادثة عبر واتساب",
    btnHireMe: "تواصل مع حسام",
    statExp: "سنوات خبرة محاسبية",
    statAudit: "معايير التقارير والتدقيق",
    statErp: "منصات سحابية ومتاجر",
    statWorkers: "عاملاً إدارة أجور وبصمة",
    portraitName: "أ. حسام جاد",
    portraitRole: "استشاري الأنظمة المالية ومطور المنصات الرقمية",
    servicesTag: "الخدمات الاستشارية والحلول",
    servicesTitle: "مجالات الاستشارة والخبرة المؤسسية",
    servicesDesc: "حلول متكاملة تجمع بين الدقة المحاسبية القانونية والقدرة الهندسية البرمجية لدعم نمو الشركات والمنشآت.",
    projectsTag: "سابقة الأعمال الموثقة",
    projectsTitle: "منصات تعليمية وتجارية وأنظمة مالية إنتاجية",
    projectsDesc: "حلول برمجية ومحاسبية تم تصميمها وتطبيقها فعلياً لخدمة المنشآت التجارية والمؤسسات التعليمية والإغاثية. انقر على أي صورة لتكبيرها واستعراض تفاصيلها.",
    readMore: "التفاصيل والمعرض ↗",
    liveDemo: "زيارة الموقع الحي ↗",
    zoomHint: "انقر لتكبير الصورة 🔍",
    skillsTag: "القدرات الفنية والمؤسسية",
    skillsTitle: "الكفاءات والأنظمة المتكاملة",
    skillsDesc: "إتقان شامل للبرمجيات المحاسبية القياسية، المعايير المالية الدولية، وتطوير المنصات الرقمية المتخصصة.",
    careerTag: "المسار المهني والأكاديمي",
    careerTitle: "الخبرات العملية والتعليم",
    careerDesc: "محطات عملية حقيقية في مسك الدفاتر، التسويات البنكية، إدارة سلاسل التوريد، وحوكمة الصرف المالي.",
    credsTag: "المؤهلات والاعتمادات",
    credsTitle: "الشهادات المهنية والأكاديمية",
    credsDesc: "شهادات معتمدة تعزز الممارسة المهنية في المحاسبة المالية، المراقبة والتقييم، وإدارة النظم.",
    contactHeadline: "جاهز للمساهمة في ضبط وتطوير عملياتكم المالية والرقمية",
    contactDesc: "سواء كنتم بحاجة إلى محاسب مالي دقيق لإمساك الدفاتر وإعداد التسويات والقوائم الختامية، أو بناء وتطوير منصة رقمية ونظام ERP متكامل، أو إنشاء متجر إلكتروني احترافي، أنا جاهز لتقديم قيمة ملموسة وفورية.",
    btnWhatsapp: "محادثة واتساب مباشرة",
    btnEmail: "إرسال بريد إلكتروني",
    btnCopyPhone: "نسخ رقم الهاتف",
    copySuccess: "تم نسخ رقم الهاتف بنجاح!",
    footerText: "© 2026 أ. حسام جاد (Husam Jad) — استشاري الأنظمة المالية والمحاسبية ومطور الحلول الرقمية. جميع الحقوق محفوظة."
  },
  en: {
    pageTitle: "Husam Jad | Financial Systems Consultant & Full-Stack Solutions Architect",
    pageDesc: "Executive portfolio of Husam Jad: Corporate Accountant & Full-Stack Solutions Architect specializing in IFRS financial reporting, cloud ERP platforms, edtech ecosystems, and custom e-commerce.",
    navServices: "Practice Areas",
    navProjects: "Projects & Systems",
    navSkills: "Competencies",
    navCareer: "Experience",
    navCreds: "Credentials",
    navContact: "Contact",
    heroStatus: "Available for Corporate Accounting, Custom ERP & Full-Stack Web Platforms",
    heroTitle: "Husam Jad — Financial Systems Consultant & Full-Stack Solutions Architect",
    heroDesc: "Corporate Accountant and Full-Stack Solutions Architect with over 3 years of hands-on experience in full-cycle bookkeeping, IFRS financial reporting, bank reconciliations, and workforce payroll administration. Specialized in bridging financial rigor with modern software engineering—building production edtech ecosystems, cloud ERP platforms, and custom e-commerce systems.",
    btnProjects: "Explore Systems & Work",
    btnDownloadCv: "📄 Download Executive CV (PDF)",
    btnDownloadCvShort: "📄 Executive CV (PDF)",
    btnGithub: "GitHub",
    btnGithubProfile: "GitHub Profile",
    btnLinkedin: "LinkedIn",
    btnContact: "WhatsApp Chat",
    btnHireMe: "Hire Husam",
    statExp: "Years Accounting Experience",
    statAudit: "Financial Reporting & Audit",
    statErp: "Cloud ERP & Web Systems",
    statWorkers: "Workforce Payroll Managed",
    portraitName: "Husam Jad",
    portraitRole: "Financial Systems Consultant & Solutions Architect",
    servicesTag: "Advisory & Practice Areas",
    servicesTitle: "Core Consulting & Engineering Services",
    servicesDesc: "End-to-end solutions bridging regulatory accounting precision with enterprise software engineering to scale commercial ventures.",
    projectsTag: "Proven Track Record",
    projectsTitle: "Production Platforms, Financial Systems & E-Commerce",
    projectsDesc: "Production-grade operational platforms deployed for educational institutions, commercial enterprises, and humanitarian initiatives. Click any image to view in high resolution.",
    readMore: "View Details & Gallery ↗",
    liveDemo: "Live Website ↗",
    zoomHint: "Click to zoom image 🔍",
    skillsTag: "Capabilities",
    skillsTitle: "Core Competencies & Technology Stack",
    skillsDesc: "Comprehensive proficiency across standard corporate accounting platforms, IFRS reporting, and custom web/ERP software engineering.",
    careerTag: "Work History",
    careerTitle: "Professional Experience & Education",
    careerDesc: "Documented history of general ledger maintenance, banking reconciliations, procurement, and donor compliance.",
    credsTag: "Credentials",
    credsTitle: "Professional Certifications & Degrees",
    credsDesc: "Accredited certifications strengthening professional practice in financial accounting, monitoring & evaluation, and systems engineering.",
    contactHeadline: "Ready to Strengthen and Digitize Your Financial Operations",
    contactDesc: "Whether you require a rigorous corporate accountant, audit-ready financial statements, bank reconciliations, custom ERP engineering, or a full-featured web platform, I am ready to deliver immediate measurable impact.",
    btnWhatsapp: "Direct WhatsApp Message",
    btnEmail: "Send Email",
    btnCopyPhone: "Copy Phone Number",
    copySuccess: "Phone number copied to clipboard!",
    footerText: "© 2026 Husam Jad. All rights reserved. Financial Accounting & Full-Stack Systems Portfolio."
  }
};

let currentLang = localStorage.getItem("husam_portfolio_lang") || localStorage.getItem("hossam_portfolio_lang") || "ar";

// Lightbox state
let activeLightboxGallery = [];
let activeLightboxIndex = 0;
let isLightboxZoomed = false;

document.addEventListener("DOMContentLoaded", () => {
  setupLanguage();
  renderAllSections();
  setupModal();
  setupLightbox();
  setupMobileMenu();
});

function setupLanguage() {
  const toggleBtn = document.getElementById("langToggleBtn");
  if (!toggleBtn) return;

  applyLanguage(currentLang);

  toggleBtn.addEventListener("click", () => {
    currentLang = currentLang === "ar" ? "en" : "ar";
    localStorage.setItem("husam_portfolio_lang", currentLang);
    applyLanguage(currentLang);
  });
}

function applyLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  // Update Page Title and Meta Description
  if (I18N[lang] && I18N[lang].pageTitle) {
    document.title = I18N[lang].pageTitle;
  }
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && I18N[lang] && I18N[lang].pageDesc) {
    metaDesc.setAttribute("content", I18N[lang].pageDesc);
  }

  const toggleBtn = document.getElementById("langToggleBtn");
  if (toggleBtn) {
    toggleBtn.textContent = lang === "ar" ? "🌐 English" : "🌐 عربي";
  }

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (I18N[lang] && I18N[lang][key]) {
      el.textContent = I18N[lang][key];
    }
  });

  renderAllSections();
}

function renderAllSections() {
  renderServices();
  renderProjects();
  renderCompetencies();
  renderTimeline();
  renderCredentials();
}

function renderServices() {
  const container = document.getElementById("servicesGrid");
  if (!container) return;

  container.innerHTML = SERVICES.map(s => `
    <div class="service-card">
      <div class="service-card-top">
        <div class="service-icon">${s.icon}</div>
        <span class="service-tag">${s.tag[currentLang]}</span>
      </div>
      <h3 class="service-title">${s.title[currentLang]}</h3>
      <p class="service-desc">${s.desc[currentLang]}</p>
      <ul class="service-capabilities-list">
        ${s.capabilities.map(c => `
          <li class="service-capability-item">
            <span class="bullet-icon"></span>
            <span>${c[currentLang]}</span>
          </li>
        `).join('')}
      </ul>
    </div>
  `).join('');
}

function renderProjects() {
  const container = document.getElementById("projectsGrid");
  if (!container) return;

  container.innerHTML = PROJECTS.map(p => `
    <div class="project-card" data-id="${p.id}">
      <div class="project-preview-box" onclick="handleCardImageClick('${p.id}')" title="${I18N[currentLang].zoomHint}">
        <img src="${p.previewImg}" alt="${p.title[currentLang]}" class="project-preview-img" loading="lazy">
        <div class="preview-zoom-overlay">
          <span class="zoom-badge">🔍 ${I18N[currentLang].zoomHint}</span>
        </div>
      </div>
      
      <div class="project-card-body">
        <div class="project-card-header">
          <span class="project-tag">${p.tag[currentLang]}</span>
        </div>
        
        <h3 class="project-title">${p.title[currentLang]}</h3>
        <p class="project-desc">${p.desc[currentLang]}</p>
        
        <ul class="project-highlights-list">
          ${p.highlights.map(h => `<li class="project-highlight-item">${h[currentLang]}</li>`).join('')}
        </ul>

        <div class="project-footer">
          <div class="project-tools">
            ${p.tools.map(t => {
              const label = typeof t === 'object' ? t[currentLang] : t;
              return `<span class="tool-badge">${label}</span>`;
            }).join('')}
          </div>

          <div class="project-actions">
            ${p.link ? `
              <a href="${p.link}" target="_blank" rel="noopener" class="btn-project-link">
                <span>${I18N[currentLang].liveDemo}</span>
              </a>
            ` : ''}
            <button class="btn-gallery-trigger" onclick="openModal('${p.id}')">
              ${I18N[currentLang].readMore}
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

function renderCompetencies() {
  const container = document.getElementById("competenciesGrid");
  if (!container) return;

  container.innerHTML = COMPETENCIES.map(c => `
    <div class="competency-card">
      <div class="competency-icon">${c.icon}</div>
      <h3 class="competency-title">${c.title[currentLang]}</h3>
      <ul class="competency-list">
        ${c.skills.map(s => `
          <li class="competency-item">
            <span class="bullet-icon"></span>
            <span>${s[currentLang]}</span>
          </li>
        `).join('')}
      </ul>
    </div>
  `).join('');
}

function renderTimeline() {
  const container = document.getElementById("timelineContainer");
  if (!container) return;

  container.innerHTML = TIMELINE.map(t => `
    <div class="timeline-entry">
      <div class="timeline-meta">
        <h3 class="timeline-position">${t.role[currentLang]}</h3>
        <span class="timeline-duration">${t.period}</span>
      </div>
      <div class="timeline-organization">${t.org[currentLang]}</div>
      <ul class="timeline-points">
        ${t.points.map(pt => `
          <li class="timeline-point">${pt[currentLang]}</li>
        `).join('')}
      </ul>
    </div>
  `).join('');
}

function renderCredentials() {
  const container = document.getElementById("credsGrid");
  if (!container) return;

  container.innerHTML = CREDENTIALS.map(c => `
    <div class="cred-box">
      <div class="cred-icon">${c.icon}</div>
      <h3 class="cred-title">${c.title[currentLang]}</h3>
      <p class="cred-issuer">${c.issuer[currentLang]}</p>
      <p class="cred-desc">${c.desc[currentLang]}</p>
    </div>
  `).join('');
}

function setupModal() {
  const overlay = document.getElementById("projectModal");
  const closeBtn = document.getElementById("modalCloseBtn");

  if (!overlay || !closeBtn) return;

  closeBtn.addEventListener("click", closeModal);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("active") && !document.getElementById("imageLightbox").classList.contains("active")) {
      closeModal();
    }
  });
}

window.openModal = function(id) {
  const project = PROJECTS.find(p => p.id === id);
  if (!project) return;

  const overlay = document.getElementById("projectModal");
  const title = document.getElementById("modalTitle");
  const tag = document.getElementById("modalTag");
  const content = document.getElementById("modalContent");

  title.textContent = project.title[currentLang];
  tag.textContent = project.tag[currentLang];

  let galleryHtml = "";
  if (project.gallery && project.gallery.length > 0) {
    galleryHtml = `
      <div class="modal-gallery-title">📸 ${currentLang === 'ar' ? 'معرض صور واجهات المشروع (انقر على أي صورة لتكبيرها بملء الشاشة)' : 'Project Interface Screenshots (Click any image to enlarge)'}</div>
      <div class="modal-gallery-grid">
        ${project.gallery.map((g, idx) => `
          <div class="modal-gallery-item" onclick="openProjectLightbox('${project.id}', ${idx})" title="${I18N[currentLang].zoomHint}">
            <div class="modal-img-wrap">
              <img src="${g.src}" alt="${g.caption[currentLang]}" class="modal-gallery-img">
              <span class="gallery-zoom-icon">🔍</span>
            </div>
            <div class="modal-gallery-caption">${g.caption[currentLang]}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  content.innerHTML = `
    ${project.details[currentLang]}
    ${galleryHtml}
  `;

  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
};

function closeModal() {
  const overlay = document.getElementById("projectModal");
  if (overlay) overlay.classList.remove("active");
  if (!document.getElementById("imageLightbox")?.classList.contains("active")) {
    document.body.style.overflow = "";
  }
}

// Lightbox system
function setupLightbox() {
  const lightbox = document.getElementById("imageLightbox");
  const closeBtn = document.getElementById("lightboxCloseBtn");
  const prevBtn = document.getElementById("lightboxPrevBtn");
  const nextBtn = document.getElementById("lightboxNextBtn");
  const zoomBtn = document.getElementById("lightboxZoomToggle");

  if (!lightbox) return;

  closeBtn?.addEventListener("click", closeLightbox);
  prevBtn?.addEventListener("click", showPrevLightboxImage);
  nextBtn?.addEventListener("click", showNextLightboxImage);

  zoomBtn?.addEventListener("click", () => {
    const img = document.getElementById("lightboxImg");
    if (!img) return;
    isLightboxZoomed = !isLightboxZoomed;
    img.classList.toggle("zoomed", isLightboxZoomed);
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target.classList.contains("lightbox-content-wrap")) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") {
      if (document.documentElement.dir === "rtl") showNextLightboxImage();
      else showPrevLightboxImage();
    }
    if (e.key === "ArrowRight") {
      if (document.documentElement.dir === "rtl") showPrevLightboxImage();
      else showNextLightboxImage();
    }
  });

  // Mobile Touch Swipe support
  let touchStartX = 0;
  let touchEndX = 0;
  lightbox.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchEndX - touchStartX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        // swipe right
        if (document.documentElement.dir === "rtl") showNextLightboxImage();
        else showPrevLightboxImage();
      } else {
        // swipe left
        if (document.documentElement.dir === "rtl") showPrevLightboxImage();
        else showNextLightboxImage();
      }
    }
  }, { passive: true });
}

window.handleCardImageClick = function(projectId) {
  const project = PROJECTS.find(p => p.id === projectId);
  if (!project) return;
  if (project.gallery && project.gallery.length > 0) {
    openProjectLightbox(projectId, 0);
  } else {
    // Single image lightbox
    openSingleLightbox(project.previewImg, project.title[currentLang]);
  }
};

window.openProjectLightbox = function(projectId, index) {
  const project = PROJECTS.find(p => p.id === projectId);
  if (!project || !project.gallery || project.gallery.length === 0) return;

  activeLightboxGallery = project.gallery.map(g => ({
    src: g.src,
    caption: g.caption[currentLang]
  }));
  activeLightboxIndex = index;
  renderLightboxImage();
};

function openSingleLightbox(src, caption) {
  activeLightboxGallery = [{ src, caption }];
  activeLightboxIndex = 0;
  renderLightboxImage();
}

function renderLightboxImage() {
  const lightbox = document.getElementById("imageLightbox");
  const img = document.getElementById("lightboxImg");
  const caption = document.getElementById("lightboxCaption");
  const counter = document.getElementById("lightboxCounter");
  const prevBtn = document.getElementById("lightboxPrevBtn");
  const nextBtn = document.getElementById("lightboxNextBtn");

  if (!lightbox || !img) return;

  isLightboxZoomed = false;
  img.classList.remove("zoomed");

  const currentItem = activeLightboxGallery[activeLightboxIndex];
  img.src = currentItem.src;
  img.alt = currentItem.caption;
  caption.textContent = currentItem.caption;

  if (activeLightboxGallery.length > 1) {
    counter.style.display = "block";
    counter.textContent = `${activeLightboxIndex + 1} / ${activeLightboxGallery.length}`;
    if (prevBtn) prevBtn.style.display = "flex";
    if (nextBtn) nextBtn.style.display = "flex";
  } else {
    counter.style.display = "none";
    if (prevBtn) prevBtn.style.display = "none";
    if (nextBtn) nextBtn.style.display = "none";
  }

  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function showPrevLightboxImage() {
  if (activeLightboxGallery.length <= 1) return;
  activeLightboxIndex = (activeLightboxIndex - 1 + activeLightboxGallery.length) % activeLightboxGallery.length;
  renderLightboxImage();
}

function showNextLightboxImage() {
  if (activeLightboxGallery.length <= 1) return;
  activeLightboxIndex = (activeLightboxIndex + 1) % activeLightboxGallery.length;
  renderLightboxImage();
}

function closeLightbox() {
  const lightbox = document.getElementById("imageLightbox");
  if (!lightbox) return;
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");

  // Keep body overflow hidden only if the project modal is still open
  const modal = document.getElementById("projectModal");
  if (!modal || !modal.classList.contains("active")) {
    document.body.style.overflow = "";
  }
}

// Mobile Hamburger Navigation Drawer
function setupMobileMenu() {
  const toggleBtn = document.getElementById("mobileMenuToggle");
  const drawer = document.getElementById("mobileDrawer");

  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = drawer.classList.contains("active");
    if (isOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  // Close when clicking any nav link
  drawer.querySelectorAll(".mobile-nav-link, .mobile-drawer-btn").forEach(link => {
    link.addEventListener("click", () => {
      closeMobileMenu();
    });
  });

  // Close when clicking outside
  document.addEventListener("click", (e) => {
    if (drawer.classList.contains("active") && !drawer.contains(e.target) && !toggleBtn.contains(e.target)) {
      closeMobileMenu();
    }
  });
}

function openMobileMenu() {
  const toggleBtn = document.getElementById("mobileMenuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (!toggleBtn || !drawer) return;
  toggleBtn.classList.add("open");
  drawer.classList.add("active");
}

function closeMobileMenu() {
  const toggleBtn = document.getElementById("mobileMenuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (!toggleBtn || !drawer) return;
  toggleBtn.classList.remove("open");
  drawer.classList.remove("active");
}

window.copyPhone = function() {
  navigator.clipboard.writeText("+970567330344").then(() => {
    const toast = document.getElementById("copyToast");
    if (toast) {
      toast.textContent = I18N[currentLang].copySuccess;
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 3000);
    }
  });
};
