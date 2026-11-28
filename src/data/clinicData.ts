export interface SpecialityItem {
  name: string;
  short: string;
  title: string;
  body: string;
  points: string[];
  photoLabel: string;
  image: string;
  imageAlt: string;
  href: string;
}

export interface LeaderItem {
  initials: string;
  name: string;
  role: string;
  bio: string;
  credentials: string;
  image: string;
  imageAlt: string;
}

export interface DoctorCollageItem {
  image: string;
  alt: string;
  caption: string;
}

export interface RegionItem {
  name: string;
  note: string;
  href: string;
  cities: string[];
}

export interface RecipeItem {
  name: string;
  category: "Breakfast" | "Lunch" | "Snacks" | "Dinner";
  time: string;
  tag: string;
  image: string;
  alt: string;
}

export interface ExerciseVideoItem {
  title: string;
  level: string;
  duration: string;
  description: string;
  image: string;
  alt: string;
}

export interface HealthPostItem {
  category: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
}

export interface AwardItem {
  year: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  city: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BRAND_LOGO_SRC = "/assets/images/drmohans-logo.png";

export const CAMPUS_IMAGE = {
  src: "/assets/images/drmohans-campus.jpg",
  alt: "Dr. Mohan's Diabetes Specialities Centre campus in Gopalapuram, Chennai",
  label: "Dr. Mohan's Campus · Gopalapuram, Chennai",
};

export const HERO_STATS = [
  { value: "35", label: "Years of care" },
  { value: "10L+", label: "Patients served" },
  { value: "52", label: "Centres" },
  { value: "34", label: "Cities" },
  { value: "130+", label: "Doctors" },
];

export const TICKER_ITEMS = [
  "Diabetes Care",
  "Eye Care",
  "Foot Care",
  "Gastro Care",
  "Uro Care",
  "Heart Care",
  "Sleep & Circadian Care",
  "Healthy Ageing Care",
  "Home Care",
];

export const SPECIALITIES: SpecialityItem[] = [
  {
    name: "Diabetes Care",
    short: "Core diabetology",
    title: "Precision diabetes care",
    body: "A personalised plan built around your sugar profile, medicines, food habits and routine, reviewed by your diabetologist and educator at every visit.",
    points: [
      "Continuous glucose monitoring",
      "Diet and lifestyle counselling",
      "Insulin and device training",
      "Same-day tests on campus",
    ],
    photoLabel: "Indian patient consulting with diabetologist",
    image: "/src/assets/images/indian_doctor_consult_1794813338441.jpg",
    imageAlt:
      "Senior Indian diabetologist consulting with an Indian couple in a clinic room",
    href: "https://drmohans.com/precision-diabetes/",
  },
  {
    name: "Eye Care",
    short: "Retina and vision",
    title: "Diabetic eye care",
    body: "Diabetes can silently damage the retina. Regular screening finds changes early, when treatment works best.",
    points: [
      "Retina screening and imaging",
      "Diabetic retinopathy treatment",
      "Cataract and glaucoma review",
      "Vision rehabilitation advice",
    ],
    photoLabel: "Retinal screening in Indian ophthalmology unit",
    image: "/src/assets/images/indian_eye_screening_1794813339679.jpg",
    imageAlt:
      "Indian ophthalmologist performing digital retinal screening for an Indian patient",
    href: "https://drmohans.com/patient-care/eye-care/",
  },
  {
    name: "Foot Care",
    short: "Nerves and wounds",
    title: "The Foot Clinic",
    body: "Nerve damage and poor circulation put feet at risk. We check, protect and treat, so a small blister never becomes a big problem.",
    points: [
      "Neuropathy and pressure testing",
      "Wound and ulcer care",
      "Custom footwear guidance",
      "Vascular assessment",
    ],
    photoLabel: "Podiatry examination at the Foot Clinic",
    image: "/src/assets/images/indian_foot_clinic_1794813339142.jpg",
    imageAlt:
      "Indian podiatrist performing a diabetic foot sensory screening examination",
    href: "https://drmohans.com/patient-care/foot-care/",
  },
  {
    name: "Gastro Care",
    short: "Liver and gut",
    title: "Gastro and liver care",
    body: "Fatty liver and gut problems are common with diabetes. Our gastroenterology team screens, treats and tracks them alongside your sugar control.",
    points: [
      "Fatty liver screening",
      "Gut and digestion review",
      "Nutrition for liver health",
      "Coordinated medicine review",
    ],
    photoLabel: "Indian specialist reviewing liver and gastro reports",
    image: "/src/assets/images/indian_heart_gastro_care_1794813339841.jpg",
    imageAlt:
      "Indian specialist physician reviewing clinical scans and test reports with a patient",
    href: "https://drmohans.com/",
  },
  {
    name: "Uro Care",
    short: "Kidney and urinary",
    title: "Urology and kidney care",
    body: "Kidneys and the urinary tract need close watching in diabetes. We screen early and manage problems before they progress.",
    points: [
      "Kidney function screening",
      "Urinary infection care",
      "Sexual health consultation",
      "Renal protection plans",
    ],
    photoLabel: "Indian nephrologist reviewing kidney health plan",
    image: "/src/assets/images/indian_kidney_uro_care_1794813340234.jpg",
    imageAlt:
      "Indian nephrologist discussing kidney function test reports with a female patient",
    href: "https://drmohans.com/",
  },
  {
    name: "Heart Care",
    short: "Cardiac risk",
    title: "Heart care for diabetes",
    body: "Heart disease is the biggest risk for people with diabetes. We assess it early and build a plan that protects your heart.",
    points: [
      "ECG, echo and stress testing",
      "Blood pressure and lipid control",
      "Cardiac risk scoring",
      "Rehab and lifestyle advice",
    ],
    photoLabel: "Cardiac risk consultation in Chennai",
    image: "/src/assets/images/indian_heart_gastro_care_1794813339841.jpg",
    imageAlt:
      "Indian cardiologist discussing an ECG strip with an Indian male patient",
    href: "https://drmohans.com/",
  },
  {
    name: "Sleep & Circadian Care",
    short: "Rest and rhythm",
    title: "Sleep and circadian health",
    body: "Poor or irregular sleep raises blood sugar. We look at sleep apnoea, shift work and daily rhythm as part of your diabetes plan.",
    points: [
      "Sleep apnoea screening",
      "Sleep study referral",
      "Meal and light timing advice",
      "Shift-worker guidance",
    ],
    photoLabel: "Restful circadian rhythm and sleep health",
    image: "/src/assets/images/indian_sleep_health_1794813340846.jpg",
    imageAlt:
      "Indian adult resting peacefully in a calm dusk-lit bedroom for circadian health",
    href: "https://drmohans.com/",
  },
  {
    name: "Healthy Ageing Care",
    short: "Care after 60",
    title: "The Healthy Ageing Clinic",
    body: "Proactive, comprehensive care for diabetes and age-related health, from bone and balance to memory and mood.",
    points: [
      "Geriatric health check",
      "Fall and bone health review",
      "Medicine simplification",
      "Family caregiver support",
    ],
    photoLabel: "Senior Indian family enjoying active life",
    image: "/src/assets/images/indian_healthy_ageing_1794813341000.jpg",
    imageAlt:
      "Senior Indian couple walking happily with their daughter in a lush Chennai garden",
    href: "https://drmohans.com/",
  },
  {
    name: "Home Care",
    short: "Care at your door",
    title: "Home care services",
    body: "Diabetes care that comes to you: nursing, sample collection and follow-up support at home, with our Mohan's on Wheels service.",
    points: [
      "Home nursing visits",
      "Blood sample collection",
      "Dressing and wound care",
      "Tele-follow-up with your doctor",
    ],
    photoLabel: "Mohan's on Wheels home nursing care",
    image: "/src/assets/images/indian_home_care_1794813341542.jpg",
    imageAlt:
      "Indian home-care nurse checking blood pressure for an elderly gentleman in a South Indian home",
    href: "https://drmohans.com/home-care/",
  },
];

export const BEYOND_SERVICES = [
  {
    title: "Health Packages",
    description: "Check-up packages for diabetes, heart, kidney and more.",
    href: "https://drmohans.com/lab/",
  },
  {
    title: "Laboratory Services",
    description: "Blood tests and diagnostics under one roof.",
    href: "https://drmohans.com/patient-care/diabetes-laboratory/",
  },
  {
    title: "Pharmacy",
    description: "Authentic medicines and diabetes supplies at the centre.",
    href: "https://drmohans.com/patient-care/pharmacy/",
  },
  {
    title: "In-patient Facility",
    description: "Hospital care at our headquarters in Gopalapuram, Chennai.",
    href: "https://drmohans.com/patient-care/ip-facility/",
  },
  {
    title: "Dental Care",
    description: "Gum health matters more when you have diabetes.",
    href: "https://drmohans.com/patient-care/diabetes-dental-care/",
  },
  {
    title: "Surgical Services",
    description: "Planned procedures with diabetes-aware surgical teams.",
    href: "https://drmohans.com/surgical-services/",
  },
  {
    title: "International Patients",
    description: "Support for patients travelling to us from abroad.",
    href: "https://drmohans.com/international-patients/",
  },
  {
    title: "Insurance & Corporate",
    description: "Help with insurance, corporate tie-ups and paperwork.",
    href: "https://drmohans.com/corporate-insurance-services",
  },
];

export const LEADERS: LeaderItem[] = [
  {
    initials: "VM",
    name: "Dr. V. Mohan",
    role: "Founder Chairman & Chief of Diabetology",
    bio: "Leads the research and clinical vision of the network, with a lifelong aim of a diabetes complication free world.",
    credentials:
      "M.D., FRCP (Lon, Edin, Glasg & Ire), Ph.D., D.Sc., FNASc, FASc, FNA, FACE, FACP",
    image: "/assets/images/dr-v-mohan.webp",
    imageAlt:
      "Official portrait of Dr. V. Mohan, Founder Chairman & Chief of Diabetology",
  },
  {
    initials: "RMA",
    name: "Dr. R. M. Anjana",
    role: "Managing Director & Consultant",
    bio: "Runs the group's operations and patient programmes while continuing active diabetes consultation and research.",
    credentials:
      "M.B.B.S, M.D., Dip. Diab (UK), Ph.D, FICP, FACP, FRCP (Glasg, Edin, Lond), FACE",
    image: "/assets/images/dr-r-m-anjana.webp",
    imageAlt:
      "Official portrait of Dr. R. M. Anjana, Managing Director & Consultant Diabetologist",
  },
  {
    initials: "RU",
    name: "Dr. Ranjit Unnikrishnan",
    role: "Vice Chairman & Consultant",
    bio: "Guides clinical excellence and growth across centres, and consults on complex diabetes care.",
    credentials: "M.D., D.Diab, FRCP (Glasg, Edin, Lond), FACP, FICP, FACE",
    image: "/assets/images/dr-ranjit-unnikrishnan.webp",
    imageAlt:
      "Official portrait of Dr. Ranjit Unnikrishnan, Vice Chairman & Consultant Diabetologist",
  },
];

export const DOCTOR_CHIPS = [
  "Diabetology",
  "Eye",
  "Foot",
  "Gastro",
  "Uro",
  "Heart",
  "Sleep",
  "Healthy Ageing",
];

export const DOCTOR_COLLAGE: DoctorCollageItem[] = [
  {
    image: "/src/assets/images/indian_doctor_consult_1794813338441.jpg",
    alt: "Indian diabetologist consulting with a patient and spouse",
    caption: "Doctor consultation",
  },
  {
    image: "/src/assets/images/indian_educator_family_1794813338518.jpg",
    alt: "Indian diabetes educator explaining meal portions to a multi-generational family",
    caption: "Educator with family",
  },
  {
    image: "/src/assets/images/indian_foot_clinic_1794813339142.jpg",
    alt: "Podiatrist examining an Indian patient at the Foot Clinic",
    caption: "Foot clinic exam",
  },
  {
    image: "/src/assets/images/indian_eye_screening_1794813339679.jpg",
    alt: "Indian ophthalmologist performing retinal eye screening",
    caption: "Retinal eye screening",
  },
];

export const REGIONS: RegionItem[] = [
  {
    name: "Tamil Nadu",
    note: "Our home state, with the head office in Gopalapuram, Chennai.",
    href: "https://drmohans.com/diabetes-centre-locations/tamil-nadu/",
    cities: [
      "Chennai (Gopalapuram)",
      "Chunampet",
      "Coimbatore",
      "Erode",
      "Kanchipuram",
      "Karur",
      "Krishnagiri",
      "Madurai",
      "Salem",
      "Thanjavur",
      "Thoothukudi",
      "Tiruchirappalli",
      "Tirupur",
      "Vellore",
      "Vilankurichi Road",
    ],
  },
  {
    name: "Telangana",
    note: "Six centres across Hyderabad and two more in the state.",
    href: "https://drmohans.com/diabetes-centre-locations/telangana/",
    cities: [
      "A.S. Rao Nagar",
      "Dilsukh Nagar",
      "Domalguda",
      "Jubilee Hills",
      "Kukatpally",
      "Secunderabad",
      "Nizamabad",
      "Warangal",
    ],
  },
  {
    name: "Andhra Pradesh",
    note: "Ten cities, from the coast to Rayalaseema.",
    href: "https://drmohans.com/diabetes-centre-locations/andhra-pradesh/",
    cities: [
      "Chittoor",
      "Guntur",
      "Kadapa",
      "Kakinada",
      "Kurnool",
      "Nellore",
      "Rajahmundry",
      "Tirupati",
      "Visakhapatnam",
      "Vijayawada",
    ],
  },
  {
    name: "Karnataka",
    note: "Five centres across Bengaluru.",
    href: "https://drmohans.com/diabetes-centre-locations/karnataka/",
    cities: [
      "Basavanagudi",
      "JP Nagar",
      "Indira Nagar",
      "Malleswaram",
      "Whitefield",
    ],
  },
  {
    name: "West Bengal",
    note: "Centres in Kolkata and Siliguri.",
    href: "https://drmohans.com/diabetes-centre-locations/west-bengal/",
    cities: ["Kaikhali", "Siliguri", "Rashbehari"],
  },
  {
    name: "Kerala",
    note: "Centres in Calicut and Thiruvananthapuram.",
    href: "https://drmohans.com/diabetes-centre-locations/kerala/",
    cities: ["Calicut", "Thiruvananthapuram"],
  },
  {
    name: "Odisha",
    note: "Our centre in the state capital.",
    href: "https://drmohans.com/diabetes-centre-locations/odisha/",
    cities: ["Bhubaneswar"],
  },
  {
    name: "Puducherry",
    note: "Care in the union territory.",
    href: "https://drmohans.com/diabetes-centre-locations/puducherry/",
    cities: ["Puducherry"],
  },
];

export const ABOUT_PILLARS = [
  {
    label: "Vision & Mission",
    href: "https://drmohans.com/about-us/vision-mission/",
  },
  {
    label: "Growth Story",
    href: "https://drmohans.com/about-us/growth-story/",
  },
  { label: "Research (MDRF)", href: "https://mdrf.in/" },
  { label: "Education", href: "https://drmohans.com/education/" },
  { label: "Charity", href: "https://drmohans.com/charity/" },
  { label: "Homage", href: "https://drmohans.com/about-us/homage/" },
];

export const RECIPE_CATEGORIES = [
  "All",
  "Breakfast",
  "Lunch",
  "Snacks",
  "Dinner",
] as const;

export const RECIPES: RecipeItem[] = [
  {
    name: "Ragi dosa with mint chutney",
    category: "Breakfast",
    time: "25 min",
    tag: "Low GI",
    image: "/src/assets/images/ragi_dosa_chutney_1794813341167.jpg",
    alt: "South Indian ragi millet dosa served with mint chutney and vegetable sambar",
  },
  {
    name: "Moong dal chilla with curd",
    category: "Breakfast",
    time: "20 min",
    tag: "High protein",
    image: "/src/assets/images/moong_dal_chilla_1794813341904.jpg",
    alt: "Golden Indian moong dal chilla pancakes with fresh curd and coriander chutney",
  },
  {
    name: "Vegetable oats upma",
    category: "Breakfast",
    time: "15 min",
    tag: "High fibre",
    image: "/src/assets/images/veg_oats_upma_1794813342958.jpg",
    alt: "Tempered vegetable oats upma with curry leaves, peanuts and coconut chutney",
  },
  {
    name: "Millet khichdi with ghee",
    category: "Lunch",
    time: "30 min",
    tag: "Low GI",
    image: "/src/assets/images/millet_khichdi_1794813342582.jpg",
    alt: "Warm Indian foxtail millet khichdi with roasted cumin and cucumber raita",
  },
  {
    name: "Brown rice sambar bowl",
    category: "Lunch",
    time: "35 min",
    tag: "High fibre",
    image: "/src/assets/images/brown_rice_sambar_1794813343009.jpg",
    alt: "Balanced South Indian thali with unpolished brown rice, drumstick sambar, beans poriyal and curd",
  },
  {
    name: "Roasted chana chaat",
    category: "Snacks",
    time: "10 min",
    tag: "High protein",
    image: "/src/assets/images/roasted_chana_chaat_1794813343462.jpg",
    alt: "Spiced Indian roasted chana chaat with onions, pomegranate and lime",
  },
  {
    name: "Sprouts and cucumber salad",
    category: "Snacks",
    time: "10 min",
    tag: "Low carb",
    image: "/src/assets/images/sprouts_cucumber_salad_1794813343703.jpg",
    alt: "Fresh green moong sprouts salad with cucumber, carrot and pomegranate",
  },
  {
    name: "Tandoori fish with salad",
    category: "Dinner",
    time: "30 min",
    tag: "Low carb",
    image: "/src/assets/images/tandoori_fish_salad_1794813344305.jpg",
    alt: "Charred Indian tandoori spiced fish fillet with fresh kachumber salad",
  },
  {
    name: "Palak dal with jowar roti",
    category: "Dinner",
    time: "35 min",
    tag: "High fibre",
    image: "/src/assets/images/palak_dal_jowar_1794813343632.jpg",
    alt: "Homestyle palak dal spinach lentil curry served with jowar millet rotis",
  },
];

export const EXERCISE_VIDEOS: ExerciseVideoItem[] = [
  {
    title: "10-minute chair exercises",
    level: "Beginner",
    duration: "10 min",
    description:
      "Gentle seated moves for joints, circulation and blood sugar. Safe for older adults and anyone with foot concerns.",
    image: "/src/assets/images/indian_chair_exercise_1794813344968.jpg",
    alt: "Senior Indian woman performing gentle seated chair exercises in a sunlit living room",
  },
  {
    title: "Post-meal walking routine",
    level: "Beginner",
    duration: "15 min",
    description:
      "A simple walk after meals that helps blunt the sugar rise. Learn pace, timing and warm-up.",
    image: "/src/assets/images/indian_post_meal_walk_1794813346457.jpg",
    alt: "Middle-aged Indian couple briskly walking along a tree-lined park pathway",
  },
  {
    title: "Yoga for blood sugar",
    level: "Easy",
    duration: "20 min",
    description:
      "Breathing and poses chosen for stress, flexibility and insulin sensitivity, guided step by step.",
    image: "/src/assets/images/indian_yoga_diabetes_1794813346159.jpg",
    alt: "Indian man and woman practicing calm yoga stretches and pranayama on a sunlit veranda",
  },
  {
    title: "Home strength basics",
    level: "Intermediate",
    duration: "25 min",
    description:
      "Body-weight strength moves to build muscle, which helps your body use glucose better.",
    image: "/src/assets/images/indian_home_strength_1794813346318.jpg",
    alt: "Indian adult performing bodyweight squats inside a bright apartment",
  },
];

export const HUB_CATEGORIES = [
  "All",
  "Diabetes 101",
  "Nutrition",
  "Eye & Foot",
  "Heart & Kidney",
  "Sleep & Mind",
] as const;

export const HEALTH_POSTS: HealthPostItem[] = [
  {
    category: "Diabetes 101",
    title: "Type 1, type 2 and prediabetes: what is the difference?",
    summary:
      "A plain-language guide to the types of diabetes, who gets them and how they are managed.",
    image: "/src/assets/images/indian_hba1c_testing_1794813346831.jpg",
    alt: "Indian lab technician preparing an HbA1c test beside a glucose meter",
  },
  {
    category: "Nutrition",
    title: "Does rice have to go? A practical plate for South Indian meals",
    summary:
      "How to keep the foods you love and still keep your sugars in range.",
    image: "/src/assets/images/brown_rice_sambar_1794813343009.jpg",
    alt: "Balanced South Indian meal plate with portioned brown rice, sambar and poriyal",
  },
  {
    category: "Eye & Foot",
    title: "Five daily foot checks every person with diabetes should do",
    summary: "Simple habits that catch problems early and keep you walking.",
    image: "/src/assets/images/indian_foot_clinic_1794813339142.jpg",
    alt: "Diabetic foot examination at a modern Indian podiatry clinic",
  },
  {
    category: "Heart & Kidney",
    title: "Why your doctor asks for a kidney test every year",
    summary:
      "What the numbers mean and what you can do to protect your kidneys.",
    image: "/src/assets/images/indian_kidney_uro_care_1794813340234.jpg",
    alt: "Indian specialist reviewing annual kidney function reports with a patient",
  },
  {
    category: "Sleep & Mind",
    title: "How poor sleep pushes your blood sugar up",
    summary:
      "The link between sleep, stress hormones and glucose, and how to sleep better.",
    image: "/src/assets/images/indian_sleep_health_1794813340846.jpg",
    alt: "Calm Indian bedroom at dusk supporting healthy circadian sleep rhythm",
  },
  {
    category: "Diabetes 101",
    title: "Your HbA1c explained: what is a good target for you?",
    summary: "Why targets differ with age and health, and how often to test.",
    image: "/src/assets/images/indian_doctor_consult_1794813338441.jpg",
    alt: "Indian diabetologist explaining HbA1c targets during consultation",
  },
  {
    category: "Nutrition",
    title: "Millets for diabetes: which ones and how much",
    summary: "Ragi, jowar, bajra and more, compared for everyday cooking.",
    image: "/src/assets/images/ragi_dosa_chutney_1794813341167.jpg",
    alt: "South Indian ragi millet dosa served with chutney and sambar",
  },
  {
    category: "Eye & Foot",
    title: "When to get your eyes checked if you have diabetes",
    summary: "Screening schedules and warning signs you should never ignore.",
    image: "/src/assets/images/indian_eye_screening_1794813339679.jpg",
    alt: "Digital retinal examination at an Indian ophthalmology clinic",
  },
];

export const AWARDS: AwardItem[] = [
  {
    year: "2012",
    title: "Padma Shri to Dr. V. Mohan",
    description:
      "National civilian honour for contributions to medicine and diabetes care in India.",
  },
  {
    year: "2018",
    title: "Dr. Harold Rifkin Award (ADA)",
    description:
      "American Diabetes Association honour awarded to Dr. V. Mohan for distinguished international service.",
  },
  {
    year: "2019",
    title: "IDF Centre of Excellence",
    description:
      "International Diabetes Federation recognition for multidisciplinary clinical standards and research.",
  },
  {
    year: "2021",
    title: "ICMR Lifetime Achievement",
    description:
      "Recognition for landmark epidemiology including the ICMR–INDIAB nationwide diabetes study.",
  },
  {
    year: "2023",
    title: "NABH Accreditation Renewal",
    description:
      "National Accreditation Board for Hospitals & Healthcare Providers certification across clinical care.",
  },
  {
    year: "2024",
    title: "WHO / Global Research Distinction",
    description:
      "Madras Diabetes Research Foundation honoured for pioneering South Asian precision diabetes research.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "One of the best places to go for your diabetic review. They are very systematic, have all necessary facilities, the place is very clean and the staff are friendly.",
    name: "Rajeev K R",
    city: "Chennai",
  },
  {
    quote:
      "All the facilities for the tests are available within the campus, so it is easy to complete everything in a single go. Follow-up is very good.",
    name: "Sindhuja B",
    city: "Chennai",
  },
  {
    quote:
      "Very professional, very cheerful, very efficient. A happy place with good vibes. I have been bringing my close relatives here for 20 to 25 years.",
    name: "Siddhanth Ravindran",
    city: "Chennai",
  },
  {
    quote:
      "Streamlined and smooth process. There is always someone to guide you. Been visiting for the last 10 years and still counting.",
    name: "Manish Das",
    city: "Chennai",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "How often should I get my HbA1c tested?",
    answer:
      "Most people are advised to test about every three months, or twice a year once sugars are steady. Your doctor will set the right interval for you.",
  },
  {
    question: "Can I still eat rice if I have diabetes?",
    answer:
      "Usually yes, in a measured portion with vegetables, dal or protein. Our dietitians help you plan South Indian and North Indian meals you can keep enjoying.",
  },
  {
    question: "Do I need to fast before my tests?",
    answer:
      "Some tests, such as fasting glucose and lipid profile, need an overnight fast. Our team will tell you exactly what to do when you book.",
  },
  {
    question: "How often should I check my eyes and feet?",
    answer:
      "At least once a year, and sooner if you notice blurred vision, numbness, tingling or a sore that is slow to heal.",
  },
  {
    question: "Can I book for a family member or a health package?",
    answer:
      "Yes. Use the Book Appointment button, call +91 96771 88888, or message us on WhatsApp at any hour.",
  },
];
