import { ProcessStep } from '@/types';

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: {
      ar: 'المعاينة الفنية ودراسة الموقع',
      en: 'Technical Site Assessment & Consultation',
    },
    description: {
      ar: 'زيارة ميدانية لمعاينة الموقع، قياس الأبعاد، وتحديد أنسب نظام ميكانيكي (سكيمر / أوفر فلو) وحساب الاحتياجات الهيدروليكية.',
      en: 'On-site evaluation of site terrain, structural dimensions, hydraulic requirements, and optimal pool system selection (Skimmer vs. Overflow).',
    },
    details: {
      ar: [
        'معاينة طبيعة التربة ومناسيب الموقع',
        'تحديد مسارات خطوط السباكة ومكان غرفة الطلمبات',
        'مناقشة رغبات المالك والمواصفات المطلوبة'
      ],
      en: [
        'Evaluating ground levels and soil characteristics',
        'Routing hydraulic pipe runs and optimal pump room siting',
        'Aligning with client preferences and functional requirements'
      ],
    },
  },
  {
    step: 2,
    title: {
      ar: 'التنسيق الهندسي وحسابات التدفق',
      en: 'Engineering Coordination & Flow Sizing',
    },
    description: {
      ar: 'التنسيق الكامل مع المهندس الإنشائي والمصمم لتحديد أقطار المواسير، قدرات الطلمبات، وسعة فلاتر الرمل المناسبة للمسطح المائي.',
      en: 'Precise hydraulic calculations for pipe diameters, flow velocity, pump horsepower, and quartz sand filter turnover rates.',
    },
    details: {
      ar: [
        'حساب معدل تدوير المياه (Turnover Rate)',
        'تحديد عدد مخارج الدفع ونقاط السحب والسكيمرات',
        'تجهيز مخطط المسارات الكهروميكانيكية'
      ],
      en: [
        'Calculating pool volume turnover rates (4–6 hours)',
        'Sizing wall returns, main drains, and skimmer throats',
        'Finalizing electromechanical schematic layout'
      ],
    },
  },
  {
    step: 3,
    title: {
      ar: 'توريد المعدات والمواد الأصلية',
      en: 'Certified Material & Equipment Procurement',
    },
    description: {
      ar: 'تأمين كافة مستلزمات المشروع من مواسير PVC-U ضغط عالي، طلمبات موثوقة، فلاتر رملية، كشافات ليد، ومحابس أصلية.',
      en: 'Procuring pressure-rated Schedule 40/80 PVC-U pipework, commercial pumps, quartz filters, and underwater IP68 LED lights.',
    },
    details: {
      ar: [
        'فحص الخامات والتأكد من مطابقتها للمواصفات',
        'توفير لوحات التحكم ومكونات الحماية الكهربائية',
        'توريد إكسسوارات السباحة والسلالم والإنارة'
      ],
      en: [
        'Rigorous quality checks on all pressure-bearing components',
        'Sourcing IP-rated weatherproof electrical control panels',
        'Supplying high-grade stainless steel hardware and trim'
      ],
    },
  },
  {
    step: 4,
    title: {
      ar: 'التنفيذ الميداني والإشراف الدقيق',
      en: 'On-Site Execution & Hydrostatic Testing',
    },
    description: {
      ar: 'تمديد الشبكات، ولحام المواسير، وتجهيز الجلب الحائطية ومخارج المياه، وإجراء اختبار الضغط الهيدروليكي قبل أعمال الصب والتشطيب.',
      en: 'Laying pipe runs, solvent welding, wall fitting positioning, and conducting continuous hydrostatic pressure hold testing before concrete casting.',
    },
    details: {
      ar: [
        'لحام وتثبيت مواسير الضغط ومخارج السحب والدفع',
        'إجراء اختبار ضغط بالمياه للشبكة بالكامل للتأكد من عدم وجود تسريب',
        'تجميع وربط معدات غرفة الطلمبات باحترافية'
      ],
      en: [
        'Precision solvent-cementing and anchoring of all lines',
        'Hydrostatic water pressure testing to verify 100% leak-free integrity',
        'Professional manifold piping inside the filtration room'
      ],
    },
  },
  {
    step: 5,
    title: {
      ar: 'التشغيل التجريبي وضبط التوازن',
      en: 'Commissioning & Chemical Water Balancing',
    },
    description: {
      ar: 'ملء المسبح واختبار الطلمبات والفلاتر، وتعديل سرعات التدفق، وضبط المعايير الكيميائية للمياه لتكون نقية وآمنة تماماً.',
      en: 'Initial pool filling, startup commissioning, filter backwash cycling, flow balancing, and chemical calibration (pH/Chlorine).',
    },
    details: {
      ar: [
        'اختبار دورات الغسيل العكسي والفلترة العادية',
        'معايرة أجهزة الحقن وكشافات الإنارة الليلية',
        'تسليم المياه بمستوى نقاء كريستالي فائق'
      ],
      en: [
        'Testing backwash, rinse, and filtration operational cycles',
        'Calibrating chemical dosing and underwater night illumination',
        'Handing over crystal-clear water ready for immediate enjoyment'
      ],
    },
  },
  {
    step: 6,
    title: {
      ar: 'التسليم والدعم الفني المستمر',
      en: 'Handover & Long-Term Maintenance Support',
    },
    description: {
      ar: 'تسليم المشروع للمالك مع شرح تفصيلي لأسلوب التشغيل الدوري، وتوفير خط دعم مباشر وصيانة دورية لحماية الاستثمار.',
      en: 'Detailed briefing on operational guidelines, routine maintenance checklists, and direct ongoing technical support for peace of mind.',
    },
    details: {
      ar: [
        'تدريب المالك أو فريق العمل على التشغيل السهل',
        'توفير جداول الصيانة ومواعيد غسيل الفلاتر',
        'استجابة سريعة لأي استفسارات أو أعمال صيانة دورية'
      ],
      en: [
        'Comprehensive operational orientation for owner/staff',
        'Preventive maintenance schedules and backwash logs',
        'Reliable, responsive ongoing technical assistance'
      ],
    },
  },
];
