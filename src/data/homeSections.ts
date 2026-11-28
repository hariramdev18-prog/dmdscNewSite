import { SITE_CONFIG } from "./siteConfig";

export interface HeroPillar {
  id: string;
  index: string;
  title: string;
  description: string;
  route: string;
}

export interface MedicalSpecialtyItem {
  id: string;
  index: string;
  title: string;
  description: string;
  focusLabel: string;
  route: string;
  image: string;
  objectPosition?: string;
}

export interface HealthcareServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  careMode: string;
  route: string;
  image: string;
}

export interface Diabetes360Node {
  id: string;
  index: string;
  title: string;
  role: string;
  summary: string;
  coordinatedCare: string[];
  route: string;
  ctaLabel: string;
  iconName:
    | "HeartPulse"
    | "Droplets"
    | "Activity"
    | "Footprints"
    | "Eye"
    | "Apple"
    | "Microscope"
    | "Pill";
}

export interface EndocrinologyCapability {
  id: string;
  title: string;
  detail: string;
  route: string;
}

export const HERO_PILLARS: readonly HeroPillar[] = [
  {
    id: "precision-diabetes-care",
    index: "01",
    title: "Precision Diabetes Care",
    description:
      "Genetic, phenotypic & biomarker profiling tailored to Indian metabolic patterns.",
    route: "/precision-diabetes",
  },
  {
    id: "specialised-diabetes-technology",
    index: "02",
    title: "Specialised Diabetes Technology",
    description:
      "24x7 AGP glucose monitoring, Insulin Pump therapy & DEMR care continuity.",
    route: "#endocrinology-centre",
  },
  {
    id: "diabetes-360-care",
    index: "03",
    title: "Diabetes 360° Care",
    description:
      "Coordinated protection connecting heart, kidneys, liver, eyes, feet & nutrition.",
    route: "#diabetes-360",
  },
  {
    id: "integrated-multispeciality",
    index: "04",
    title: "Integrated Multispeciality Healthcare",
    description:
      "8 medical specialties, 10 allied services & 75-bed inpatient suites under one roof.",
    route: "#medical-specialties",
  },
];

// Strictly Medical Specialties (8 cards) — zero Healthcare Services mixed in
const specialtyImage = (id: string): string => `/assets/images/${id}.png`;

export const MEDICAL_SPECIALTIES: readonly MedicalSpecialtyItem[] = [
  {
    id: "cardiac-care",
    index: "01",
    title: "Cardiac Care",
    focusLabel: "Preventive & Interventional Cardiology",
    description:
      "Early cardiovascular screening, ECG, arterial stiffness assessment, and lipid management engineered for elevated diabetic heart risk.",
    route: "/patient-care/diabetes-cardiac-care",
    image: specialtyImage("cardiac-care"),
  },
  {
    id: "kidney-care",
    index: "02",
    title: "Kidney Care",
    focusLabel: "Nephrology & Dialysis Unit",
    description:
      "Diabetic nephropathy prevention via microalbuminuria, eGFR monitoring, and specialized hospital dialysis support.",
    route: "/patient-care/kidney-care",
    image: specialtyImage("kidney-care"),
  },
  {
    id: "liver-care",
    index: "03",
    title: "Liver Care",
    focusLabel: "Hepatology & Metabolic Liver Clinic",
    description:
      "Consultant Hepatologist evaluation, Liver Function panels, and metabolic fatty liver management at our Gopalapuram flagship.",
    route: "/doctors/dr-aswin-s-krishna",
    image: specialtyImage("liver-care"),
  },
  {
    id: "foot-orthopaedic-care",
    index: "04",
    title: "Foot & Orthopaedic Care",
    focusLabel: "Podiatry, Vascular & Bone Health",
    description:
      "Biothesiometry, Doppler vascular screening, custom offloading footwear, podiatric surgery, and bone-joint management.",
    route: "/patient-care/foot-care",
    image: specialtyImage("foot-orthopaedic-care"),
  },
  {
    id: "gastroenterology",
    index: "05",
    title: "Gastroenterology",
    focusLabel: "GI & Laparoscopic Care",
    description:
      "Surgical and digestive health consultations integrated with metabolic disease protocols at our Gopalapuram centre.",
    route: "/doctors/dr-balamurugan-r",
    image: specialtyImage("gastroenterology"),
  },
  {
    id: "urology",
    index: "06",
    title: "Urology",
    focusLabel: "Renal-Urinary & Screening Support",
    description:
      "Coordinated evaluation of urinary tract health, diabetic kidney pathways, and preventive men’s PSA screening panels.",
    route: "/patient-care/kidney-care",
    image: specialtyImage("urology"),
  },
  {
    id: "surgical-services",
    index: "07",
    title: "Surgical Services",
    focusLabel: "Glycemic-Safe Operating Suites",
    description:
      "Dedicated surgical care across laparoscopic, bariatric, ophthalmic cataract, and limb preservation procedures.",
    route: "/surgeries",
    image: specialtyImage("surgical-services"),
  },
  {
    id: "endocrinology",
    index: "08",
    title: "Endocrinology",
    focusLabel: "Complex Diabetes & Hormonal Care",
    description:
      "Specialist endocrine protocols for Type 1, Type 2, monogenic MODY diabetes, thyroid conditions, and insulin pump therapy.",
    route: "/precision-diabetes",
    image: specialtyImage("endocrinology"),
  },
];

// Strictly Healthcare Services (10 cards) — zero Medical Specialties mixed in
export const HEALTHCARE_SERVICES: readonly HealthcareServiceItem[] = [
  {
    id: "diet-nutrition",
    index: "01",
    title: "Diet & Nutrition",
    careMode: "Registered Clinical Dietitians",
    description:
      "Evidence-based Indian meal planning, glycemic index guidance, and medical nutrition therapy tailored to daily routines.",
    route: "/diabetes-diet",
    image: SITE_CONFIG.heroImages.holisticWellness,
  },
  {
    id: "pregnancy-gdm",
    index: "02",
    title: "Pregnancy & Gestational Diabetes (GDM)",
    careMode: "Maternal & Fetal Glycemic Care",
    description:
      "Structured monitoring, safe nutrition, and endocrinology follow-up supporting healthy pregnancies and postpartum prevention.",
    route: "/patient-care/pregnancy",
    image:
      "https://drmohans.com/static/de50df976f143656756edd4eb3310b77/420d3/SM671675.webp",
  },
  {
    id: "weight-management",
    index: "03",
    title: "Weight Management",
    careMode: "Diabetes Obesity Centre",
    description:
      "Medically supervised weight reduction, body composition profiling, and metabolic reversal support programs.",
    route: "/patient-care/weight-loss",
    image:
      "https://drmohans.com/static/3b1a49e7600b10a2945ef1e9190d479b/da54f/SM687810.webp",
  },
  {
    id: "stress-management",
    index: "04",
    title: "Stress Management",
    careMode: "Psychosocial Diabetes Counselling",
    description:
      "Targeted behavioral counselling and stress-reduction care addressing cortisol’s direct impact on blood glucose stability.",
    route: "/patient-care/stress-management",
    image:
      "https://drmohans.com/static/7f84fb96ae5a13e434f6eb1f8aff3f27/fd3d1/Group-1000004186.webp",
  },
  {
    id: "healthy-living",
    index: "05",
    title: "Healthy Living",
    careMode: "Fitness & Physiotherapy Wellness",
    description:
      "Structured exercise prescriptions, physiotherapy, and sustainable daily movement coaching for lifelong metabolic resilience.",
    route: "/patient-care/fitness",
    image:
      "https://drmohans.com/static/922f751482cf1f68821173ddec76675f/8803f/image-8.webp",
  },
  {
    id: "corporate-healthcare",
    index: "06",
    title: "Corporate Healthcare",
    careMode: "Workplace Screening & Insurance",
    description:
      "On-site metabolic screenings, lifestyle modification workshops, and TPA cashless hospitalization facilitation for teams.",
    route: "/corporate-insurance-services",
    image:
      "https://drmohans.com/static/030da4b10b2a6857e2009f506d43fff8/3c187/Corporate-Insurance-Services-inside.webp",
  },
  {
    id: "sleep-management",
    index: "07",
    title: "Sleep Management",
    careMode: "Circadian & Sleep Health",
    description:
      "Clinical evaluation of sleep disorders, apnea risk, and circadian rhythm alignment linked to insulin sensitivity.",
    route: "/department-of-sleep-health-circadian",
    image:
      "https://drmohans.com/static/diabetes-sleepImage-new-ac6283c0fca6cbfe8802dbde2bf73c0b.png",
  },
  {
    id: "home-care",
    index: "08",
    title: "Home Care",
    careMode: "Doorstep Diagnostics & Support",
    description:
      "Fasting home blood sample collection, CGM sensor guidance, nursing assistance, and remote specialist consultations.",
    route: "/home-care",
    image:
      "https://drmohans.com/static/359058adfea9b4ceb450066d6ea26c9e/377d9/Group-1000003287-1.webp",
  },
  {
    id: "laboratory-services",
    index: "09",
    title: "Laboratory Services",
    careMode: "NABL & CAP Standard Diagnostics",
    description:
      "High-precision Bio-Rad Variant II HbA1c, C-Peptide, lipid, renal, and preventive biomarkers across our network.",
    route: "/patient-care/diabetes-laboratory",
    image:
      "https://drmohans.com/static/dbe2aabe9467a689f04acf9731134dd0/8803f/143522098_l_normal_none-2.webp",
  },
  {
    id: "pharmacy",
    index: "10",
    title: "Pharmacy",
    careMode: "Dispensing & Cold-Chain Insulin",
    description:
      "Temperature-monitored insulin storage, prescribed diabetes medications, glucose monitoring strips, and pharmacist guidance.",
    route: "/patient-care/pharmacy",
    image:
      "https://drmohans.com/static/e372f419e753fdca49681c8c28bcc9a4/68887/196416553_l_normal_none-1.webp",
  },
];

// Diabetes 360° Care Ecosystem (8 coordinated connections)
export const DIABETES_360_NODES: readonly Diabetes360Node[] = [
  {
    id: "cardiac-care",
    index: "01",
    title: "Cardiac Care",
    role: "Cardio-Metabolic Risk Protection",
    summary:
      "People living with diabetes face twice the risk of cardiovascular events. Our cardiac pathway integrates blood pressure, ECG, arterial stiffness, and lipid control directly into every diabetes review.",
    coordinatedCare: [
      "Arterial stiffness & intimal medial thickness checks",
      "Hypertension & dyslipidemia therapy optimization",
      "Coordinated physician–cardiologist follow-up",
    ],
    route: "/patient-care/diabetes-cardiac-care",
    ctaLabel: "Explore Cardiac Care",
    iconName: "HeartPulse",
  },
  {
    id: "kidney-care",
    index: "02",
    title: "Kidney Care",
    role: "Early Diabetic Nephropathy Prevention",
    summary:
      "Systematic annual screening catches microalbuminuria and eGFR shifts early so kidney function can be preserved long before symptoms appear, supported by ICU dialysis at our flagship centre.",
    coordinatedCare: [
      "Routine microalbuminuria & Urine P/C ratio screening",
      "Serum creatinine, eGFR & electrolyte surveillance",
      "In-house renal protection and dialysis readiness",
    ],
    route: "/patient-care/kidney-care",
    ctaLabel: "Explore Kidney Care",
    iconName: "Droplets",
  },
  {
    id: "liver-care",
    index: "03",
    title: "Liver Care",
    role: "Hepatology & Metabolic Liver Health",
    summary:
      "Shared insulin-resistance pathways closely connect diabetes and fatty liver disease. Our hepatology consultations align liver enzyme monitoring with targeted metabolic care.",
    coordinatedCare: [
      "Specialist Hepatologist review (Gopalapuram flagship)",
      "Integrated Liver Function Tests across checkup packages",
      "Unified metabolic, lipid, and nutrition interventions",
    ],
    route: "/doctors/dr-aswin-s-krishna",
    ctaLabel: "Meet Our Hepatologist",
    iconName: "Activity",
  },
  {
    id: "foot-care",
    index: "04",
    title: "Foot Care",
    role: "Neuropathy, Vascular & Limb Preservation",
    summary:
      "Dedicated Foot Clinic protocols combine vibration perception testing, vascular Doppler evaluation, podiatric surgery, and custom offloading footwear to stop ulcers before they start.",
    coordinatedCare: [
      "Biothesiometry & arterial Doppler neuropathy checks",
      "Orthopaedic and podiatric wound & surgical care",
      "In-house therapeutic diabetic footwear fabrication",
    ],
    route: "/patient-care/foot-care",
    ctaLabel: "Explore Foot Clinic",
    iconName: "Footprints",
  },
  {
    id: "eye-care",
    index: "05",
    title: "Eye Care",
    role: "Indira Eye Institute & Retina Grading",
    summary:
      "Our dedicated ophthalmology department pioneered Wisconsin ETDRS retinal grading in Asia, detecting diabetic retinopathy and cataract early to safeguard lifelong vision.",
    coordinatedCare: [
      "Wisconsin (ETDRS) standardized retinal photography",
      "Dedicated medical retina, glaucoma & cataract surgeons",
      "Seamless eye review scheduled within the same clinic visit",
    ],
    route: "/patient-care/eye-care",
    ctaLabel: "Explore Eye Care",
    iconName: "Eye",
  },
  {
    id: "nutrition",
    index: "06",
    title: "Nutrition",
    role: "Registered Clinical Dietetics",
    summary:
      "Based on insights from Dr. Mohan’s Atlas of Indian Foods and ICMR-INDIAB studies, our dietitians craft realistic, culturally familiar nutrition plans alongside medical therapy.",
    coordinatedCare: [
      "Calibrated macronutrient & glycemic load planning",
      "Gestational, renal, and weight-management meal guidance",
      "Direct coordination with your consulting diabetologist",
    ],
    route: "/diabetes-diet",
    ctaLabel: "Explore Diet & Nutrition",
    iconName: "Apple",
  },
  {
    id: "diagnostics",
    index: "07",
    title: "Diagnostics",
    role: "NABL & CAP Benchmarked Labs",
    summary:
      "India’s first NABL-accredited diabetes biochemistry lab powers fast, standardized HbA1c, C-Peptide, thyroid, renal, and monogenic genetic panels synced straight into our DEMR.",
    coordinatedCare: [
      "Bio-Rad Variant II standardized HbA1c testing",
      "52-to-73 parameter preventive packages & C-Peptide assays",
      "Temperature-controlled home sample collection option",
    ],
    route: "/patient-care/diabetes-laboratory",
    ctaLabel: "Explore Laboratory",
    iconName: "Microscope",
  },
  {
    id: "pharmacy",
    index: "08",
    title: "Pharmacy",
    role: "Cold-Chain Insulin & Adherence Support",
    summary:
      "Prescription accuracy closes the care loop. Our hospital pharmacies maintain verified cold-chain storage for insulins, glucose sensors, and essential chronic therapies.",
    coordinatedCare: [
      "Authentic cold-chain insulins & oral hypoglycemic agents",
      "CGM sensor, pump consumables & glucometer access",
      "Clear dosing & storage counselling on discharge or OPD",
    ],
    route: "/patient-care/pharmacy",
    ctaLabel: "Explore Pharmacy",
    iconName: "Pill",
  },
];

export const ENDOCRINOLOGY_CAPABILITIES: readonly EndocrinologyCapability[] = [
  {
    id: "precision-monogenic",
    title: "Monogenic, MODY & Precision Diabetes",
    detail:
      "Genetic and C-Peptide phenotyping distinguishing Type 1, Type 2, LADA, and monogenic MODY variants for personalized non-insulin or targeted therapy.",
    route: "/precision-diabetes",
  },
  {
    id: "insulin-pump-agp",
    title: "Insulin Pump Centre & 24×7 AGP / CGM",
    detail:
      "Continuous subcutaneous insulin infusion (CSII) initiation paired with two-week Ambulatory Glucose Profile (AGP) sensors for tight glycemic visibility.",
    route: "/patient-care/insulin-management",
  },
  {
    id: "thyroid-hormonal",
    title: "Thyroid, PCOS & Metabolic Endocrinology",
    detail:
      "Coordinated endocrine evaluation for hypothyroidism, obesity, gestational hyperglycemia, dyslipidemia, and osteoporosis alongside diabetes care.",
    route: "/patient-care/diabetes-obesity-centre",
  },
  {
    id: "demr-continuity",
    title: "Asia’s Pioneering Diabetes EMR (DEMR)",
    detail:
      "Longitudinal glycemic, eye, kidney, and foot records accessible across all 52 centres so every specialist reviews one unified clinical timeline.",
    route: "/about-us/growth-story",
  },
];
