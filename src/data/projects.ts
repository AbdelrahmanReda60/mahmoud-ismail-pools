import { Project } from '@/types';

export const projectsData: Project[] = [
  {
    id: 'luxury-infinity-pool-residence',
    title: {
      ar: 'مسبح سكني فاخر بنظام الأوفر فلو',
      en: 'Luxury Residential Overflow Swimming Pool',
    },
    category: 'pools',
    location: {
      ar: 'فيلا خاصة — مصر',
      en: 'Private Villa — Egypt',
    },
    role: {
      ar: 'تنفيذ شبكات السباكة الكهروميكانيكية والإنارة المائية',
      en: 'Electromechanical Plumbing & Submersible LED Execution',
    },
    description: {
      ar: 'تنفيذ متكامل لشبكة السحب والتدوير لنظام الأوفر فلو، مدعوم بنظام إنارة غاطسة وتوزيع متجانس للرواجع لضمان نقاء المياه.',
      en: 'Complete installation of overflow hydraulic circulation manifolds, underwater LED mood lighting, and balanced wall returns for optimal water clarity.',
    },
    coverImage: '/images/pools/pool_01.webp',
    gallery: [
      '/images/pools/pool_01.webp',
      '/images/pools/pool_02.webp',
      '/images/pools/pool_03.webp',
      '/images/pools/pool_04.webp',
    ],
    featured: true,
  },
  {
    id: 'skimmer-pool-garden-estate',
    title: {
      ar: 'حمام سباحة سكيمر مدمج بالحديقة',
      en: 'Integrated Skimmer Pool & Garden Hardscape',
    },
    category: 'pools',
    location: {
      ar: 'قصر خاص — مصر',
      en: 'Private Estate — Egypt',
    },
    role: {
      ar: 'تنفيذ ميكانيكي كامل وتركيب كشافات ومعدات المسبح',
      en: 'Turnkey Mechanical Execution & Equipment Fitting',
    },
    description: {
      ar: 'تنفيذ شبكات السكيمر المزدوجة ومخارج الدفع الأرضية والجدارية مع اختبار الضغط بالكامل.',
      en: 'Dual-skimmer layout with hydro-tested PVC lines, multi-level suction points, and integrated stone coping interface.',
    },
    coverImage: '/images/pools/pool_05.webp',
    gallery: [
      '/images/pools/pool_05.webp',
      '/images/pools/pool_06.webp',
      '/images/pools/pool_07.webp',
      '/images/pools/pool_08.webp',
    ],
    featured: true,
  },
  {
    id: 'commercial-sand-filter-manifold',
    title: {
      ar: 'غرفة طلمبات رئيسية ومحطة فلترة رملية',
      en: 'Commercial Pump Room & Multi-Sand Filter Station',
    },
    category: 'mechanical',
    location: {
      ar: 'مشروع سياحي وسكني — مصر',
      en: 'Resort & Residential Complex — Egypt',
    },
    role: {
      ar: 'تأسيس وربط شبكات غرف الطلمبات وصمامات التحكم',
      en: 'Pump Room Engineering, Piping & Multi-Port Manifolds',
    },
    description: {
      ar: 'تجميع وتوصيل شبكات الضغط العالي لطلمبات السحب وفلاتر الرمل المتعددة مع محابس الغسيل العكسي ولوحة الحماية الكهربائية.',
      en: 'Assembly of heavy-duty circulation pumps, multi-unit quartz sand filters, backwash discharge manifolds, and automated chemical feeders.',
    },
    coverImage: '/images/mechanical/mech_01.webp',
    gallery: [
      '/images/mechanical/mech_01.webp',
      '/images/mechanical/mech_02.webp',
      '/images/mechanical/mech_03.webp',
      '/images/mechanical/mech_04.webp',
    ],
    featured: true,
  },
  {
    id: 'architectural-tiered-fountain',
    title: {
      ar: 'نافورة كلاسيكية متعددة المستويات',
      en: 'Classical Multi-Tiered Water Fountain',
    },
    category: 'fountains',
    location: {
      ar: 'مدخل فيلا راقية — مصر',
      en: 'Luxury Residence Entry — Egypt',
    },
    role: {
      ar: 'تنفيذ الشبكة الهيدروليكية وتوزيع النوزلات والطلمبات الغاطسة',
      en: 'Hydraulic Piping, Jet Nozzle Alignment & Pump Setup',
    },
    description: {
      ar: 'تنفيذ منظومة تدوير المياه وضبط فوهات الرش المتناسقة مع نظام إنارة ليلية غاطسة.',
      en: 'Engineered water pressure balancing across concentric tiers with brass fountain nozzles and synchronized underwater spotlights.',
    },
    coverImage: '/images/fountains/fountain_01.webp',
    gallery: [
      '/images/fountains/fountain_01.webp',
      '/images/fountains/fountain_02.webp',
      '/images/fountains/fountain_03.webp',
      '/images/fountains/fountain_04.webp',
    ],
    featured: true,
  },
  {
    id: 'central-plaza-circular-fountain',
    title: {
      ar: 'نافورة دائرية مركزية بمسطح مائي واسع',
      en: 'Central Plaza Circular Jet Water Feature',
    },
    category: 'fountains',
    location: {
      ar: 'مشروع استثماري — مصر',
      en: 'Commercial & Residential Plaza — Egypt',
    },
    role: {
      ar: 'تنفيذ كهروميكانيكي وتمديد خطوط السحب والدفع والتحكم',
      en: 'Electromechanical Execution & Distribution Piping',
    },
    description: {
      ar: 'تركيب منظومة طلمبات عالية التدفق مع حلقة نوزلات دائرية لتأثيرات مائية عمودية متوازنة.',
      en: 'High-flow booster pumps driving radial jet arrays with precise height regulation and perimeter overflow drainage.',
    },
    coverImage: '/images/fountains/fountain_05.webp',
    gallery: [
      '/images/fountains/fountain_05.webp',
      '/images/fountains/fountain_06.webp',
      '/images/fountains/fountain_07.webp',
    ],
    featured: true,
  },
  {
    id: 'site-civil-supervision-framing',
    title: {
      ar: 'إشراف على حفر وحديد وعزل المسابح',
      en: 'Civil Supervision, Rebar Layout & Waterproofing',
    },
    category: 'contracting',
    location: {
      ar: 'مواقع متعددة — مصر',
      en: 'Various Sites — Egypt',
    },
    role: {
      ar: 'إشراف تنفيذي ومطابقة المخططات الهندسية واختبارات العزل',
      en: 'Site Supervision, Engineering Compliance & Leak Testing',
    },
    description: {
      ar: 'متابعة مراحل التسليح وتمديد المواسير المسبقة قبل الصب، واستلام العزل المائي واختباره بالماء لمدة ٤٨ ساعة.',
      en: 'Field supervision of structural reinforcement, pre-pour conduit embeds, membrane waterproofing, and 48-hour hydrostatic hold tests.',
    },
    coverImage: '/images/contracting/contract_01.webp',
    gallery: [
      '/images/contracting/contract_01.webp',
      '/images/contracting/contract_02.webp',
      '/images/contracting/contract_03.webp',
      '/images/contracting/contract_04.webp',
    ],
    featured: true,
  },
  {
    id: 'heavy-pump-manifold-station',
    title: {
      ar: 'شبكة محابس وتوزيع ضغط عالي للتدوير',
      en: 'High-Pressure Manifold & Header Piping',
    },
    category: 'mechanical',
    location: {
      ar: 'محطة ميكانيكية — مصر',
      en: 'Mechanical Facility — Egypt',
    },
    role: {
      ar: 'تنفيذ وتجميع شبكات مواسير PVC-U صلبة ومحابس فراشة',
      en: 'Rigid PVC-U Header Fabrication & Butterfly Valves',
    },
    description: {
      ar: 'هندسة شبكة توزيع التدفق لتقليل فقد الضغط الاحتكاكي وضمان كفاءة التوزيع الهيدروليكي.',
      en: 'Hydraulic header fabrication minimizing friction head losses, fitted with industrial check valves and pressure gauges.',
    },
    coverImage: '/images/mechanical/mech_05.webp',
    gallery: [
      '/images/mechanical/mech_05.webp',
      '/images/mechanical/mech_06.webp',
      '/images/mechanical/mech_07.webp',
    ],
    featured: false,
  },
  {
    id: 'night-illuminated-swimming-pool',
    title: {
      ar: 'مسبح متألق بالإنارة المائية الليلية',
      en: 'Night-Illuminated Architectural Pool Finish',
    },
    category: 'pools',
    location: {
      ar: 'فيلا راقية — مصر',
      en: 'Luxury Villa — Egypt',
    },
    role: {
      ar: 'تنفيذ الإنارة الغاطسة وتنسيق الخطوط الميكانيكية',
      en: 'Underwater Lighting Installation & Mechanical Balancing',
    },
    description: {
      ar: 'توزيع كشافات LED مائية مضادة للماء بتغذية جهد منخفض آمنة، لضمان مظهر ساحر وأمان كامل أثناء السباحة الليلية.',
      en: 'Low-voltage safe 12V underwater LED spotlight distribution creating dramatic visual effects with zero electrical risk.',
    },
    coverImage: '/images/pools/pool_09.webp',
    gallery: [
      '/images/pools/pool_09.webp',
      '/images/pools/pool_10.webp',
      '/images/pools/pool_11.webp',
    ],
    featured: false,
  },
];
