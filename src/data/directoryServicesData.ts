export type NonPathologyCategory =
  | "All Services"
  | "Imaging & Scans"
  | "Cardiac Diagnostics"
  | "Specialty Screenings";

export type NonPathologyIconKey =
  | "sonography"
  | "echo"
  | "xray"
  | "ecg"
  | "bmd"
  | "mammography"
  | "mri"
  | "ct"
  | "nuclear"
  | "uroflowmetry"
  | "tmt";

export interface NonPathologyModality {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<NonPathologyCategory, "All Services">;
  description: string;
  prep: string;
  turnaround: string;
  badgeText: string;
  iconKey: NonPathologyIconKey;
}

export interface DiagnosticLocation {
  id: string;
  name: string;
  areaLabel: string;
  services: string;
  timings: string;
}

export interface ConsultationSpecialty {
  id: string;
  title: string;
  subtitle: string;
  focus: string;
  iconKey:
    | "general"
    | "cardiology"
    | "diabetesMellitus"
    | "nutrition"
    | "dermatology"
    | "endocrinology"
    | "ent"
    | "gynaecology"
    | "paediatrics"
    | "respiratory"
    | "urology"
    | "varicose"
    | "orthopaedics"
    | "homeopathy"
    | "physiotherapy";
}

export const NON_PATHOLOGY_CATEGORIES: NonPathologyCategory[] = [
  "All Services",
  "Imaging & Scans",
  "Cardiac Diagnostics",
  "Specialty Screenings",
];

export const NON_PATHOLOGY_SERVICES: NonPathologyModality[] = [
  {
    id: "sonography",
    title: "Sonography",
    subtitle: "All Types · Ultrasound",
    category: "Imaging & Scans",
    description:
      "Comprehensive high-resolution ultrasound scans covering abdomen, pelvis, obstetrics, Color Doppler, thyroid, and soft-tissue evaluations.",
    prep: "Fasting / full bladder as advised",
    turnaround: "Same-day report",
    badgeText: "ULTRASOUND",
    iconKey: "sonography",
  },
  {
    id: "2d-echo",
    title: "2D ECHO",
    subtitle: "Heart Imaging",
    category: "Cardiac Diagnostics",
    description:
      "Real-time cardiac echocardiography evaluating chamber dimensions, valve mechanics, ejection fraction, and blood flow.",
    prep: "No special fasting",
    turnaround: "Same-day report",
    badgeText: "CARDIAC ECHO",
    iconKey: "echo",
  },
  {
    id: "x-rays",
    title: "X-Rays",
    subtitle: "Digital Imaging",
    category: "Imaging & Scans",
    description:
      "Low-dose, sharp digital radiography for chest, joints, spine, and fracture diagnostic evaluation.",
    prep: "Walk-in / Scheduled",
    turnaround: "Within hours",
    badgeText: "DIGITAL X-RAY",
    iconKey: "xray",
  },
  {
    id: "ecg",
    title: "ECG",
    subtitle: "Heart Monitoring",
    category: "Cardiac Diagnostics",
    description:
      "Quick 12-lead resting electrocardiography capturing electrical heart rhythms, conduction intervals, and baseline cardiac health.",
    prep: "10–15 min quick check",
    turnaround: "Immediate trace",
    badgeText: "12-LEAD ECG",
    iconKey: "ecg",
  },
  {
    id: "bmd-dexa",
    title: "BMD – DEXA Scan",
    subtitle: "Bone Mineral Density",
    category: "Specialty Screenings",
    description:
      "Precision Dual-Energy X-ray Absorptiometry measuring hip and spine bone mineral density for osteoporosis and osteopenia screening.",
    prep: "Avoid calcium 24 hrs prior",
    turnaround: "Same-day report",
    badgeText: "DEXA SCAN",
    iconKey: "bmd",
  },
  {
    id: "mammography",
    title: "Mammography",
    subtitle: "Breast Screening",
    category: "Specialty Screenings",
    description:
      "High-clarity low-dose digital breast imaging designed for preventive screening and diagnostic follow-up in a comfortable setting.",
    prep: "Scheduled appointment",
    turnaround: "24-hour specialist report",
    badgeText: "BREAST SCREENING",
    iconKey: "mammography",
  },
  {
    id: "mri",
    title: "MRI",
    subtitle: "Magnetic Resonance Imaging",
    category: "Imaging & Scans",
    description:
      "Radiation-free multi-planar magnetic resonance imaging delivering exceptional clarity for brain, spine, joints, and soft tissues.",
    prep: "Remove metallic items prior",
    turnaround: "24-hour radiologist report",
    badgeText: "HIGH-FIELD MRI",
    iconKey: "mri",
  },
  {
    id: "ct-scan",
    title: "CT Scan",
    subtitle: "Computed Tomography",
    category: "Imaging & Scans",
    description:
      "Fast multi-slice cross-sectional tomography for chest, brain, abdomen, sinuses, CT angiography, and high-detail organ imaging.",
    prep: "4-hr fast if contrast advised",
    turnaround: "Same-day / 24-hr report",
    badgeText: "MULTI-SLICE CT",
    iconKey: "ct",
  },
  {
    id: "nuclear-medicine",
    title: "Nuclear Medicine",
    subtitle: "Functional & Molecular Scans",
    category: "Specialty Screenings",
    description:
      "Targeted radionuclide scans evaluating thyroid function, renal clearance, cardiac perfusion, bone metabolism, and PET diagnostics.",
    prep: "Center protocol shared on booking",
    turnaround: "24–48 hour specialist report",
    badgeText: "NUCLEAR IMAGING",
    iconKey: "nuclear",
  },
  {
    id: "uroflowmetry",
    title: "Uroflowmetry",
    subtitle: "Urodynamic Flow Assessment",
    category: "Specialty Screenings",
    description:
      "Non-invasive diagnostic urinary flow-rate measurement assessing bladder outlet dynamics and prostate health comfortably.",
    prep: "Arrive comfortably hydrated",
    turnaround: "Same-day graph & report",
    badgeText: "FLOW CURVE",
    iconKey: "uroflowmetry",
  },
  {
    id: "tmt",
    title: "TMT",
    subtitle: "Treadmill Test",
    category: "Cardiac Diagnostics",
    description:
      "Supervised graded treadmill cardiac stress testing evaluating coronary blood reserve and heart rhythm response during exertion.",
    prep: "Light meal 2–3 hrs prior · Comfort shoes",
    turnaround: "Immediate cardiologist review",
    badgeText: "STRESS TEST",
    iconKey: "tmt",
  },
];

export const AVAILABLE_LOCATIONS: DiagnosticLocation[] = [
  {
    id: "andheri-east",
    name: "Andheri East (J B Nagar)",
    areaLabel: "Western Suburbs · Central Hub",
    services: "Sonography, 2D ECHO, Digital X-Rays, ECG, BMD, Pathology",
    timings: "Mon – Sat · 8:00 AM – 8:30 PM",
  },
  {
    id: "andheri-west",
    name: "Andheri West (Lokhandwala)",
    areaLabel: "Western Suburbs",
    services: "Sonography, 2D ECHO, Digital X-Rays, ECG, Mammography",
    timings: "Mon – Sat · 8:00 AM – 8:30 PM",
  },
  {
    id: "juhu",
    name: "Juhu",
    areaLabel: "Western Suburbs",
    services: "Sonography, 2D ECHO, X-Rays, ECG, Preventive Health Screening",
    timings: "Mon – Sat · 8:00 AM – 8:30 PM",
  },
  {
    id: "kalina",
    name: "Kalina",
    areaLabel: "Central-West Connector",
    services: "Sonography, Digital X-Rays, ECG, 2D ECHO, Lab Sample Drop",
    timings: "Mon – Sat · 8:00 AM – 8:00 PM",
  },
  {
    id: "malad-west",
    name: "Malad West",
    areaLabel: "Western Suburbs",
    services: "Sonography, X-Rays, ECG, BMD, Complete Pathology",
    timings: "Mon – Sat · 8:00 AM – 8:30 PM",
  },
  {
    id: "kandivali-east",
    name: "Kandivali East (Thakur Complex)",
    areaLabel: "North Western Suburbs",
    services: "Sonography, 2D ECHO, Digital X-Rays, ECG, BMD, Mammography",
    timings: "Mon – Sat · 8:00 AM – 8:30 PM",
  },
  {
    id: "kemps-corner",
    name: "Kemps Corner (South Bombay)",
    areaLabel: "South Mumbai",
    services: "Sonography, 2D ECHO, Digital X-Rays, ECG, Mammography",
    timings: "Mon – Sat · 8:30 AM – 8:00 PM",
  },
  {
    id: "thane-gb-road",
    name: "Thane (GB Road)",
    areaLabel: "Thane Region",
    services: "Sonography, 2D ECHO, Digital X-Rays, ECG, BMD",
    timings: "Mon – Sat · 8:00 AM – 8:30 PM",
  },
  {
    id: "borivali-west",
    name: "Borivali West",
    areaLabel: "North Western Suburbs",
    services: "Sonography, 2D ECHO, Digital X-Rays, ECG, BMD, Mammography",
    timings: "Mon – Sat · 8:00 AM – 8:30 PM",
  },
  {
    id: "vashi-navi-mumbai",
    name: "Vashi, Navi Mumbai",
    areaLabel: "Navi Mumbai",
    services: "Sonography, 2D ECHO, Digital X-Rays, ECG, CT Scan, BMD",
    timings: "Mon – Sat · 8:00 AM – 8:30 PM",
  },
  {
    id: "kasarvadavali-thane",
    name: "Kasarvadavali, Thane",
    areaLabel: "Thane Region",
    services: "Sonography, Digital X-Rays, ECG, 2D ECHO, TMT, Pathology",
    timings: "Mon – Sat · 8:00 AM – 8:30 PM",
  },
  {
    id: "worli-south-bombay",
    name: "Worli, South Bombay",
    areaLabel: "South Mumbai",
    services: "Sonography, 2D ECHO, Digital X-Rays, ECG, MRI, Mammography",
    timings: "Mon – Sat · 8:30 AM – 8:00 PM",
  },
];

export const VIDEO_CONSULTATION_SPECIALTIES: ConsultationSpecialty[] = [
  {
    id: "general-medicine",
    title: "General Medicine",
    subtitle: "Primary Physicians",
    focus: "Acute illness, fever workups, lab report interpretation, and chronic care.",
    iconKey: "general",
  },
  {
    id: "cardiology",
    title: "Cardiology",
    subtitle: "Heart Specialists",
    focus: "Cholesterol, ECG/2D ECHO review, blood pressure, and preventive cardiac guidance.",
    iconKey: "cardiology",
  },
  {
    id: "diabetes-mellitus",
    title: "Diabetes Mellitus",
    subtitle: "Glycemic & Metabolic Care",
    focus: "Type 1 & Type 2 diabetes care, HbA1c review, FBS/PPBS tracking, and medication adjustments.",
    iconKey: "diabetesMellitus",
  },
  {
    id: "nutrition",
    title: "Nutrition",
    subtitle: "Dietetics & Wellness",
    focus: "Personalized therapeutic meal plans, weight management, vitamin deficiency guidance, and lifestyle coaching.",
    iconKey: "nutrition",
  },
  {
    id: "dermatology",
    title: "Dermatology",
    subtitle: "Skin, Hair & Nail Care",
    focus: "Acne, eczema, hair fall evaluations, pigmentation, allergies, and clinical skincare guidance.",
    iconKey: "dermatology",
  },
  {
    id: "endocrinology",
    title: "Endocrinology",
    subtitle: "Hormone Specialists",
    focus: "Thyroid profiles, PCOS, metabolic disorders, cortisol, and bone health.",
    iconKey: "endocrinology",
  },
  {
    id: "ent",
    title: "ENT",
    subtitle: "Ear, Nose & Throat",
    focus: "Sinusitis, allergies, vertigo, throat infections, and hearing evaluation.",
    iconKey: "ent",
  },
  {
    id: "gynaecology-obstetrics",
    title: "Gynaecology & Obstetrics",
    subtitle: "Women's Health",
    focus: "PCOS, prenatal reviews, hormonal panels, and preventive women's wellness.",
    iconKey: "gynaecology",
  },
  {
    id: "paediatrics",
    title: "Paediatrics",
    subtitle: "Child & Adolescent Care",
    focus: "Pediatric consultations, nutrition advice, growth tracking, and follow-ups.",
    iconKey: "paediatrics",
  },
  {
    id: "respiratory-medicine",
    title: "Respiratory Medicine",
    subtitle: "Pulmonology",
    focus: "Asthma, chronic cough, bronchitis, sleep breathing, and lung recovery.",
    iconKey: "respiratory",
  },
  {
    id: "urology",
    title: "Urology",
    subtitle: "Urinary & Kidney Care",
    focus: "Kidney stones, UTI guidance, prostate PSA report review, and bladder health.",
    iconKey: "urology",
  },
  {
    id: "varicose-veins",
    title: "Varicose Veins",
    subtitle: "Vascular Specialists",
    focus: "Venous insufficiency assessment, Doppler scan review, and interventional advice.",
    iconKey: "varicose",
  },
  {
    id: "orthopaedics",
    title: "Orthopaedics",
    subtitle: "Bone, Joint & Spine Care",
    focus: "Joint pain, sports injuries, arthritis care, DEXA BMD review, and fracture follow-ups.",
    iconKey: "orthopaedics",
  },
  {
    id: "homeopathy",
    title: "Homeopathy",
    subtitle: "Holistic Constitutional Care",
    focus: "Gentle individualized remedies for chronic allergies, skin conditions, immunity, and stress.",
    iconKey: "homeopathy",
  },
  {
    id: "physiotherapy",
    title: "Physiotherapy",
    subtitle: "Rehab & Mobility Therapy",
    focus: "Guided posture correction, back/neck pain exercises, post-surgery recovery, and mobility plans.",
    iconKey: "physiotherapy",
  },
];
