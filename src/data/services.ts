import { Service } from '@/types';

export const servicesData: Service[] = [
  {
    id: 'swimming-pools',
    slug: 'swimming-pools',
    title: {
      ar: 'تنفيذ وتركيب حمامات السباحة',
      en: 'Swimming Pool Execution & Installation',
    },
    shortDescription: {
      ar: 'تنفيذ متكامل لشبكات حمامات السباحة السكيمر والأوفر فلو، وتجهيز غرف الطلمبات والإنارة.',
      en: 'Turnkey execution of Skimmer & Overflow pool plumbing, pump room setup, and underwater LED lighting.',
    },
    fullDescription: {
      ar: 'تنفيذ شبكات السباكة الكهروميكانيكية لحمامات السباحة بمختلف أحجامها وأنظمتها، بدءاً من تمديد مواسير الضغط العالي ومخارج السحب والدفع، وحتى تركيب السلالم والشلالات والإنارة المائية الديكورية.',
      en: 'Comprehensive electromechanical plumbing for residential and commercial swimming pools, from high-pressure piping manifolds, inlets, and main drains to waterfall integration and aesthetic LED lighting.',
    },
    iconName: 'waves',
    image: '/images/pools/pool_01.webp',
    features: {
      ar: [
        'تمديد شبكات مواسير PVC ضغط عالي مطابقة للمواصفات',
        'تنفيذ حمامات السباحة بنظام Skimmer ونظام Overflow',
        'تركيب كشافات الإنارة الغاطسة LED الموفرة والمقاومة للمياه',
        'تركيب معدات السلالم ومقابض الستانلس ستيل والشلالات',
        'اختبارات الضغط الهيدروليكي قبل الصب النهائي لمنع التسريب'
      ],
      en: [
        'High-pressure PVC piping networks conforming to engineering standards',
        'Execution of both Skimmer and Overflow recirculation systems',
        'Installation of waterproof submersible LED lighting systems',
        'Stainless steel ladder, handrail, and architectural waterfall mounting',
        'Hydraulic pressure testing prior to concrete casting to eliminate leaks'
      ],
    },
    featured: true,
    order: 1,
  },
  {
    id: 'fountains-water-features',
    slug: 'fountains-water-features',
    title: {
      ar: 'النافورات والشلالات المائية',
      en: 'Architectural Fountains & Water Features',
    },
    shortDescription: {
      ar: 'تصميم وتنفيذ الشبكات الميكانيكية للنافورات الراقصة والثابتة والشلالات الجدارية.',
      en: 'Execution of hydraulic piping, jet nozzles, and submersible pumps for outdoor and indoor fountains.',
    },
    fullDescription: {
      ar: 'تنفيذ شبكات المياه وأنظمة الضخ للنافورات المركزية، النوافير الجدارية، والمساقط المائية، مع ضبط زوايا الرش وتوزيع الفوهات وتأمين منظومة الإنارة والتحكم الكهربائي.',
      en: 'Engineering water circulation, high-head pumps, and jet nozzles for central fountains, tiered water features, and cascading wall fountains, complete with synchronized lighting and control panels.',
    },
    iconName: 'droplets',
    image: '/images/fountains/fountain_01.webp',
    features: {
      ar: [
        'تركيب فوهات ونوزلات النافورات بأنماط رش متعددة',
        'توزيع طلمبات الغاطس والسطحية مع صمامات التحكم في الضغط',
        'تنفيذ شلالات ومساقط الستائر المائية المدمجة بالحدائق',
        'تأمين لوحات التحكم الكهربائية ومؤقتات التشغيل التلقائي',
        'تنقية وتدوير مياه النافورات لضمان نقاء واستمرارية التشغيل'
      ],
      en: [
        'Installation of precision brass and stainless steel fountain nozzles',
        'Submersible and dry-pit pump setup with balancing pressure valves',
        'Cascading water blades and sheer descent waterfalls for landscapes',
        'Automated timer control panels and waterproof power distribution',
        'Continuous water filtration and circulation for crystal-clear jets'
      ],
    },
    featured: true,
    order: 2,
  },
  {
    id: 'mechanical-systems',
    slug: 'mechanical-systems',
    title: {
      ar: 'غرف الطلمبات والأنظمة الميكانيكية',
      en: 'Pump Rooms & Mechanical Systems',
    },
    shortDescription: {
      ar: 'تأسيس وتجميع غرف الطلمبات، فلاتر الرمل، والمحابس متعددة المنافذ بأعلى درجات الإتقان.',
      en: 'Assembly and piping of heavy-duty pump rooms, commercial sand filters, and multiport valve manifolds.',
    },
    fullDescription: {
      ar: 'هندسة غرف الطلمبات وتنظيم المسارات الميكانيكية لسهولة الصيانة والتشغيل، بما يشمل تجميع محطات الفلترة الرملية، طلمبات السحب والدفع، أنظمة الحقن الكيميائي، ومحابس عدم الرجوع.',
      en: 'Engineered pump room layouts optimizing fluid dynamics and maintenance access, including multi-filter commercial sand setups, high-flow booster pumps, chemical dosing feeders, and check valves.',
    },
    iconName: 'cpu',
    image: '/images/mechanical/mech_01.webp',
    features: {
      ar: [
        'تجميع وربط طلمبات السحب والتدوير بالفلاتر الرملية',
        'تجهيز محابس الفلترة Multi-port Valves لعمليات الغسيل العكسي',
        'تركيب وحدات حقن الكلور والـ pH الأوتوماتيكية',
        'تنظيم المسارات ومصائد الشعر والشوائب لسهولة الخدمة',
        'تأريض وحماية المعدات الكهربائية ضد الرطوبة وتغير الفولتية'
      ],
      en: [
        'Precision alignment of circulation pumps with quartz sand filters',
        'Multi-port valve manifold configuration for efficient backwash cycles',
        'Automated inline chlorine generators and pH dosing systems',
        'Ergonomic piping layouts with heavy-duty strainers for easy cleaning',
        'Electrical grounding and IP-rated weatherproof panel protection'
      ],
    },
    featured: true,
    order: 3,
  },
  {
    id: 'maintenance-renovation',
    slug: 'maintenance-renovation',
    title: {
      ar: 'الصيانة الدورية وتجديد المسابح',
      en: 'Pool Maintenance, Renovation & Restoration',
    },
    shortDescription: {
      ar: 'معالجة المياه الخضراء، تجديد السيراميك والموزاييك، إصلاح التسريبات وتغيير رمال الفلاتر.',
      en: 'Green-to-clean water restoration, mosaic retiling, leak detection repair, and sand media replacement.',
    },
    fullDescription: {
      ar: 'خدمات شاملة لإعادة إحياء حمامات السباحة المتهالكة، تبدأ من التنظيف الكيميائي العميق، إزالة الطحالب والرواسب الكلسية، معالجة فواصل التمدد، صيانة الطلمبات وتغيير وسائط الفلترة.',
      en: 'Comprehensive overhaul and restoration services for existing pools, ranging from deep acid washing, shock chlorination, and algae eradication to tile grouting, pump rewinding, and silica sand replacement.',
    },
    iconName: 'wrench',
    image: '/images/maintenance/maint_01.webp',
    features: {
      ar: [
        'تحويل المياه الخضراء والمستنقعات إلى مياه كريستالية نقية',
        'تغيير رمال السيليكا وزجاج الفلاتر وتحسين كفاءة الترويق',
        'صيانة وتغيير مواتير الطلمبات والمكثفات وموانع التسريب (Mechanical Seals)',
        'معالجة شروخ الحوائط وفواصل التمدد المقاومة للمياه',
        'برامج صيانة دورية شهرية وموسمية للفيلات والمنتجعات'
      ],
      en: [
        'Rapid green-to-clean water transformation and shock balancing',
        'Silica sand and active glass media replenishment for high clarity',
        'Pump motor rewinding, capacitor swaps, and mechanical seal repairs',
        'Expansion joint resealing and structural underwater epoxy patching',
        'Periodic monthly and seasonal maintenance contracts for villas & resorts'
      ],
    },
    featured: true,
    order: 4,
  },
  {
    id: 'landscape-contracting',
    slug: 'landscape-contracting',
    title: {
      ar: 'تنسيق المواقع والمقاولات المرافقة',
      en: 'Landscape Contracting & Outdoor Execution',
    },
    shortDescription: {
      ar: 'دمج المسطحات المائية بالأرضيات الحجرية، المشايات، وشبكات الري المحيطة بالمسابح.',
      en: 'Harmonious integration of pool copings, hardscape stone walkways, and perimeter irrigation lines.',
    },
    fullDescription: {
      ar: 'تنفيذ الأعمال الميدانية المرافقة لحمامات السباحة والحدائق، بما يشمل تركيب بردورات المسابح المانعة للانزلاق (Coping Stones)، الممرات الحجرية، تصريف مياه الأمطار والمحيط المائي.',
      en: 'Executing hardscape and civil finishes around pool and fountain areas, including non-slip travertine/marble coping stones, perimeter drainage channels, and landscape water coordination.',
    },
    iconName: 'trees',
    image: '/images/contracting/contract_01.webp',
    features: {
      ar: [
        'تركيب حواف وبردورات المسابح المانعة للانزلاق',
        'تجهيز قنوات الصرف السطحي (Drainage Channels) حول المسبح',
        'تنسيق مسارات الإضاءة الأرضية والديكورية بالحديقة',
        'الإشراف على أعمال الحفر والعزل المائي المزدوج',
        'التكامل مع شبكات الري الأوتوماتيكي للمسطحات الخضراء'
      ],
      en: [
        'Precision laying of anti-slip swimming pool coping stones and tiles',
        'Installation of perimeter deck drainage grates and runoff channels',
        'Coordination of garden ambient and in-ground uplighting conduits',
        'Supervision of excavation, compaction, and double membrane waterproofing',
        'Interfacing with automatic landscape turf irrigation networks'
      ],
    },
    featured: true,
    order: 5,
  },
  {
    id: 'supply-supervision',
    slug: 'supply-supervision',
    title: {
      ar: 'التوريدات والإشراف الميداني',
      en: 'Equipment Supply & Site Supervision',
    },
    shortDescription: {
      ar: 'توريد الطلمبات والفلاتر الأصلية ومتابعة دقيقة لمراحل التنفيذ طبقاً للمخططات الهندسية.',
      en: 'Direct supply of certified pumps and filtration units, backed by rigorous site quality supervision.',
    },
    fullDescription: {
      ar: 'توفير كافة مستلزمات ومعدات حمامات السباحة والنافورات الأصلية ذات الاعتمادية العالية، مع تقديم خدمة الإشراف الميداني المباشر على مقاولي التنفيذ لضمان الالتزام بالمواصفات الهندسية.',
      en: 'Supplying certified electromechanical equipment, valves, and chemicals directly to projects, combined with on-site professional supervision ensuring strict compliance with engineering drawings.',
    },
    iconName: 'truck',
    image: '/images/mechanical/mech_02.webp',
    features: {
      ar: [
        'توريد طلمبات ومحركات ومعدات من علامات موثوقة',
        'توريد محابس ومواسير PVC-U المقاومة للضغط والمواد الكيميائية',
        'الإشراف الميداني اليومي ومراقبة الجودة في الموقع',
        'استلام مراحل الحديد والعزل واختبارات الضغط بالنيابة عن المالك',
        'تقديم تقارير فنية واستشارات للمشاريع تحت الإنشاء'
      ],
      en: [
        'Direct supply of high-efficiency commercial and residential pumps',
        'Supply of pressure-rated Schedule 40/80 PVC-U pipes and fittings',
        'Daily on-site milestone inspection and quality control assurance',
        'Supervising rebar layouts, waterproofing, and hydraulic pressure holds',
        'Technical consultation reports for ongoing and under-construction projects'
      ],
    },
    featured: true,
    order: 6,
  },
];
