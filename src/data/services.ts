// Official Dr. Mohan's Diabetes Specialities Centre Patient Care Departments (22+ Services)

export interface ServiceSection {
  title: string;
  content: string;
  image: string;
}

export interface ServiceHighlight {
  title: string;
  description: string;
  image: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface PatientService {
  slug: string;
  route: string;
  title: string;
  category: string;
  bannerImage: string;
  summary: string;
  sections: ServiceSection[];
  highlights: ServiceHighlight[];
  faqs: ServiceFaq[];
}

export const PATIENT_SERVICES: PatientService[] = [
  {
    "slug": "diabetes-cardiac-care",
    "route": "/patient-care/diabetes-cardiac-care",
    "title": "Cardiac Care",
    "category": "Complications & Organ Care",
    "bannerImage": "https://drmohans.com/static/8418ae67c58ac5a652ac253420896d23/c9a52/cardiac-care-scaled.webp",
    "summary": "Heart disease is a serious, common condition. If you have diabetes, your risk of developing heart disease or experiencing a stroke is doubled compared to someone without diabetes. High blood glucose can damage the nerves",
    "sections": [
      {
        "title": "The Link Between Diabetes and Heart Disease",
        "content": "Heart disease is a serious, common condition. If you have diabetes, your risk of developing heart disease or experiencing a stroke is doubled compared to someone without diabetes. High blood glucose can damage the nerves and blood vessels controlling the heart, increasing the risk of heart disease and stroke. Men are generally at higher risk for heart disease than women, but diabetes elevates the risk for everyone. Additionally, diabetes can lead to heart disease earlier in life, especially for those with long-standing diabetes. Changes in your lifestyle can significantly reduce your risk of heart disease and diabetes. These two conditions frequently occur together, but simple adjustments can help you manage diabetes and protect your heart.",
        "image": "https://drmohans.com/static/cd18dfda9957e55bd25494a375ec5d56/d38a3/162542228_l_normal_none.webp"
      }
    ],
    "highlights": [
      {
        "title": "Diabetes is a major contributing factor for heart disease.",
        "description": "Diabetes is a major contributing factor for heart disease. Individuals with diabetes are two to four times more likely to develop cardiovascular disease than adults without diabetes. The American Heart Association considers diabetes to be one of the seven major controllable risk factors for cardiovascular disease. Cardiovascular disease is considered to be the major cause of morbidity and mortality among individuals with diabetes. Individuals with diabetes have a higher risk of developing coronary artery disease (CAD), caused by a narrowing or blocking of the blood vessels that go to the heart, heart attack or stroke than individuals without diabetes. People with diabetes also tend to develop heart disease at an earlier age than those without diabetes. Some common risk factors shared by diabetes and heart disease are physical inactivity, unhealthy diet, obesity, high blood pressure and cholesterol, low birth weight, smoking and stress.\nIn individuals without diabetes, inadequate blood flow to the heart muscle may cause a variety of signs and symptoms, such as chest pain or pressure, pounding heartbeat, shortness of breath, jaw or arm pain, and sweating. However, none of these heart-related symptoms may be present in a person with diabetes. This type of heart ailment, known as ‘silent ischemia’, is a common feature among people with diabetes. The lack of symptoms may give one a false sense of good health and may prevent one from seeking medical care or treatment until serious complications have occurred. Regular screening and follow up visits with the diabetologist/physician can help one identify risk factors and heart problems before they worsen. Various tests can help assess heart function, such as an electrocardiogram (ECG). The early stages of CAD, which involves both functional and structural changes in the arteries, can be studied using sophisticated non-invasive techniques. These include carotid intimal medial thickness (IMT), endothelial dysfunction and arterial stiffness.",
        "image": "https://drmohans.com/static/ca51d7ee0a41b00f27810c7c070d5ff5/f6eba/Group-1000003286.webp"
      },
      {
        "title": "Treatments and Infrastructure",
        "description": "For more than 25 years, our patients have been treated with the highest level of cardiac care. We put our heart into caring for yours and measure our success by patient outcomes.\nOur centre is served by the eminent cardiologist team of Dr. Premanand MD.DM (Interventional cardiologist) and Dr. Sundar.\nOur centres are equipped with\nTwelve channel Electrocardiogram\nEchocardiogram with colour Doppler and stress imaging facilities\nTreadmill testing with all necessary back up\nAmbulatory BP monitoring\nA 24 hour well-equipped ICU care and Cardiac intervention tie-up with a higher cardiac centre are also available.",
        "image": "https://drmohans.com/static/f5b01e01d28eab4208394f626d5dc78e/45d2b/cardiac-2.webp"
      }
    ],
    "faqs": []
  },
  {
    "slug": "diabetes-dental-care",
    "route": "/patient-care/diabetes-dental-care",
    "title": "Dental Care",
    "category": "Complications & Organ Care",
    "bannerImage": "https://drmohans.com/static/62cbb0d044b57c005114bff030309c3c/6fdfc/Group-1000003285-1.webp",
    "summary": "Diabetes affects more than just blood sugar levels; it can impact your overall health, including your dental care. Many people with diabetes experience gum problems, such as periodontal disease, which can lead to tooth l",
    "sections": [
      {
        "title": "Diabetes Dental Care",
        "content": "Diabetes affects more than just blood sugar levels; it can impact your overall health, including your dental care. Many people with diabetes experience gum problems, such as periodontal disease, which can lead to tooth loss if not treated.",
        "image": "https://drmohans.com/static/be3fc2e736b782cab577a48a78f73edb/c30fe/SM340511.webp"
      }
    ],
    "highlights": [
      {
        "title": "Dental problems",
        "description": "That can occur because of uncontrolled diabetes are:\nBleeding gums\nPeriodontitis\nGeneralized alveolar bone loss\nMobility of teeth. Other common findings are xerostomia (decreased salivary flow, dry mouth)",
        "image": "https://drmohans.com/static/39e32d4cd0488148f9e54ac58116f056/2af49/119358035_l_normal_none.webp"
      },
      {
        "title": "Diagnosis and Tests",
        "description": "That can occur because of uncontrolled diabetes are:\nDental decay\nAttrition and abrasion of teeth\nOral non-healing ulcer\nSensitivity to hot and cold sensations\nEarly precancerous lesions like leukoplakia, lichen planus\nOral fungal infections like candidiasis",
        "image": "https://drmohans.com/static/39e32d4cd0488148f9e54ac58116f056/2af49/119358035_l_normal_none.webp"
      },
      {
        "title": "Treatments and Infrastructure",
        "description": "Dental consultation\nOral prophylaxis (scaling)\nSimple and surgical extraction\nIncision and drainage of dental abscess.\nFlap surgery and curettage\nDental fillings (cosmetic fillings)\nReplacement of teeth.",
        "image": "https://drmohans.com/static/39e32d4cd0488148f9e54ac58116f056/2af49/119358035_l_normal_none.webp"
      }
    ],
    "faqs": []
  },
  {
    "slug": "diabetes-laboratory",
    "route": "/patient-care/diabetes-laboratory",
    "title": "Diabetes Laboratory",
    "category": "Diagnostics & Clinical Support",
    "bannerImage": "https://drmohans.com/static/4ae5557560f49a3ab124d976ad5ac194/0d292/78802123_l_normal_none-1.webp",
    "summary": "At Dr. Mohan’s Diabetes Specialties Centre, we know that regular blood tests and investigations are key to diabetes care. Our modern labs provide quick and reliable results to guide your treatment. With advanced tools an",
    "sections": [
      {
        "title": "Accurate Testing for Better Diabetes Care",
        "content": "At Dr. Mohan’s Diabetes Specialties Centre, we know that regular blood tests and investigations are key to diabetes care. Our modern labs provide quick and reliable results to guide your treatment. With advanced tools and skilled staff, we ensure accuracy and efficiency.",
        "image": "https://drmohans.com/static/dbe2aabe9467a689f04acf9731134dd0/8803f/143522098_l_normal_none-2.webp"
      },
      {
        "title": "Tests We Offer",
        "content": "We provide many tests to check for diabetes and related health issues. These include:\nBlood Sugar-Related Tests\nFasting Plasma Glucose: Measures blood sugar levels after fasting.\nPostprandial Plasma Glucose: Measures blood sugar levels after a meal.\nRandom Plasma Glucose: Measures blood sugar at any time of the day.\nGlycosylated HbA1c Blood Test: Tracks long-term blood sugar control.\nC-Peptide Assay (Fasting and Stimulated): Measures the body’s ability to produce and secrete insulin.\nKidney Function Tests\nBlood Urea and Serum Creatinine: Evaluate kidney function.\nUrine P/C Ratio Microalbumin Test: Finds early signs of kidney damage.\nUrine Complete Examination: Detailed check for infections or abnormalities.\nLiver Function Tests\nLiver Function Tests: Check liver health, especially for patients on medication.\nHeart Care Tests\nDoppler Test: Examines blood flow in arteries and veins.\nECG Test: Checks heart health and detects abnormalities.\nLipid Profile: Checks cholesterol and triglycerides for heart health.\nVitamin D and B12 Tests\n25-Hydroxyvitamin D: Measures levels of vitamin D, essential for bone health and well-being.\nVitamin B12: Checks levels of vitamin B12, essential for nerve and blood health.\nElectrolyte and Calcium Tests\nSerum Calcium: Assesses calcium levels for bone and nerve function.\nSerum Electrolytes: Monitors body salt levels.\nThyroid and Other Specialized Tests\nThyroid Function Tests: Check thyroid health and hormone levels.\nBiothesiometry: Assesses nerve sensitivity in diabetes patients.\nHaemogram: Helps detect anemia, infections, and other blood disorders.",
        "image": ""
      },
      {
        "title": "Why Choose Us?",
        "content": "Trusted Accuracy\nWe follow strict quality rules to ensure correct results. Our machines undergo routine checks to ensure consistent performance.\nQuick Results\nWe know fast results matter. We have advanced and smooth systems and processes. They provide fast, accurate results, so your treatment will not be delayed.\nSkilled Team\nOur lab staff are trained and experienced. They ensure that they complete every test with attention to detail. They collaborate with doctors to provide a complete view of your health.",
        "image": ""
      }
    ],
    "highlights": [],
    "faqs": [
      {
        "question": "I am type 2 diabetic patients. If I do C-Peptide testing once, should I repeat it? If so how often?",
        "answer": "In Type 2 DM there is progressive loss of insulin secretion capacity so it is important to repeat C-peptide tests yearly once from diagnosis to decide changes in treatment requirements"
      },
      {
        "question": "For Type 1 Diabetic patients. What is the duration of C-Peptide to be done? If I done it once should I repeat it every time?",
        "answer": "C-peptide levels taken at the time of diagnosis on within first few years of diagnosis of DM is useful in confirming Type – 1 DM if results are low. However it is important to repeat C-peptide after few years of diagnosis and treatment with insulin, as higher results may reflect honeymoon period or may suggest MODY. If c-peptide is totally absent and GAD is also positive it may not be repeated every time"
      },
      {
        "question": "What are the uses of AGP?",
        "answer": "It helps to assess the glycemic variability throughout the day and helps to treat the patient very precisely. It is also very useful to detect early morning hypos especially in elderly.\nHbA1c that does not match SMB\nNon-compliant patients\nTherapy adjustment\nInsulin adjustment\nHigh glucose variability\nHypoglycemia pattern\nHyperglycemia patterns\nBaseline assessment"
      },
      {
        "question": "What is the specialty of HbA1c testing?",
        "answer": "HbA1c test measure your average blood glucose over previous 8-12 weeks\nGives an indication of your long time blood glucose control\nIt is used as a screening test to identify diabetes and regular monitoring tool if you have been diagnosis with DM to know how well your DM is controlled."
      },
      {
        "question": "Why should I do my electrolytes?",
        "answer": "Electrolytes are minerals in your blood such as sodium and potassium that maintain the balance of fluids in your body.\nHigh sugars upsets body’s electrolytes control system specially sodium and potassium Acid / base upset my result in a condition known as DICA which can be seen such as life threatening. So it’s important to check electrolytes."
      },
      {
        "question": "I did not do my Haemogram last time when I visited six months back. Will it affect my diagnosis?",
        "answer": "Haemogram plays a major role in determining the health of a patient. Various blood related components and details are known by this particular test which plays a vital role in diagnosis. Hemogram is important to assess infection, anaemia and platelet abnormalities. Sometimes anaemia can interfere with HbA1c values.\nTherefore Haemogram needs to be compulsorily checked."
      }
    ]
  },
  {
    "slug": "diabetes-obesity-centre",
    "route": "/patient-care/diabetes-obesity-centre",
    "title": "Diabetes Obesity Centre",
    "category": "Lifestyle, Metabolic & Precision Care",
    "bannerImage": "https://drmohans.com/static/abd2055e383d29bba1cf7010ed05da50/0d292/SM683745.webp",
    "summary": "Obesity is the most frequently encountered metabolic disorder. Its incidence and prevalence are extremely high. Obesity is an important risk factor not only for diabetes but also for hypertension, coronary heart disease,",
    "sections": [
      {
        "title": "Services at Dr. Mohan's",
        "content": "Obesity is the most frequently encountered metabolic disorder. Its incidence and prevalence are extremely high. Obesity is an important risk factor not only for diabetes but also for hypertension, coronary heart disease, dyslipidemia and other serious health complications. In India approximately 139 million people are obese. Obesity impairs quality of life and reduces life expectancy. Weight loss is extremely important to improve sugar control and to decrease other risk associations.",
        "image": "https://drmohans.com/static/3b1a49e7600b10a2945ef1e9190d479b/da54f/SM687810.webp"
      },
      {
        "title": "BENEFITS OF 5 TO 10% WEIGHT REDUCTION",
        "content": "{'personsWithoutDiabetes': '50% risk reduction for developing new onset of diabetes', 'personsWithDiabetes': 'Reduction of the blood sugars by 30 to 50%'}\n{'personsWithoutDiabetes': '25% risk reduction in all causes of death', 'personsWithDiabetes': '-'}\n{'personsWithoutDiabetes': '10% reduction in total cholesterol', 'personsWithDiabetes': '-'}\n{'personsWithoutDiabetes': '30% reduction in triglycerides', 'personsWithDiabetes': 'Reduction of the need of oral diabetic drugs and insulin'}\n{'personsWithoutDiabetes': '40% reduction of risk of obesity-related cancers', 'personsWithDiabetes': '-'}",
        "image": ""
      },
      {
        "title": "Overview",
        "content": "Obesity is a chronic disorder with multiple serious health complications. Previously it used to be a concern only for developed countries but now it is becoming a problem for developing countries as well.\nThere is a global epidemic of obesity with prevalence as high as 30 to 40% in some regions. In India approximately 139 million people are obese.\nObesity impairs quality of life and reduces life expectancy. All the effects and complications of obesity appear at lower body weight and at a younger age in Indians as compared to the West.",
        "image": ""
      },
      {
        "title": "Weight loss journey",
        "content": "Patients are expected to comply with the weight management program as per the given plan. The nutritionist assesses the eating habits and gives individualized meal plan and specialist diets.\nThe fitness instructor assesses the levels of fitness and gives the individualized exercise plan. Based on the medical assessments involving investigations and questionnaires, the physician determines the causes of obesity, identifies co-morbidities and complications of obesity and formulates a treatment plan.\nThe team discusses the management plan with the patient and sets realistic goals, making the patient understand the benefits of weight loss. The ultimate aim is to support the patient through the whole journey of weight loss.",
        "image": "https://drmohans.com/static/46b7352e10de7cb68206a08824941896/4e308/OBESITY-WEIGHT-MANAGEMENT-FLOW-CHART.webp"
      },
      {
        "title": "Treatments and Procedures",
        "content": "ARE YOU OBESE?\nIf you have a Body Mass Index [BMI] of 25 or more, then you are obese. Obesity is caused by a number of factors including a sedentary lifestyle, a high-calorie diet with an excess of fatty foods and various other psychosocial factors. It slowly but steadily takes over your body, slows down your lifestyle and increases your risk of contracting life-threatening diseases like diabetes, hypertension, heart disease and some types of cancer.\nBUT DON’T WORRY, HELP IS AT HAND!\nWith an alarming rise in the number of people with obesity and diabetes across the world, there has been a welcome increase in research to help cure this disease. Besides diet, exercise and an active lifestyle, bariatric surgery has emerged as a successful way to treat obesity and diabetes.",
        "image": ""
      },
      {
        "title": "Expertise",
        "content": "The team at Dr Mohan’s has the full surgical expertise to handle different types of surgical interventions such as Roux-en-Y Gastric Bypass, Sleeve Gastrectomy and several others. In case the necessity of bariatric surgery is determined, the team assesses fitness for surgery and ensures that the entire support mechanism involving managing the diet plan for surgery, pre and post operative support and handling psychological issues is present to assist the patient. The patient can opt to take up the surgery after understanding the risks and benefits.\n,\"layout\":\"constrained\",\"width\":770,\"height\":465},\"alt\":\"\",\"className\":\"aligncenter wp-image-19316 inline-gatsby-image-wrapper\",\"data-wp-inline-image\":\"1\"}",
        "image": "https://drmohans.com/static/a13fe4239126a2abaa5be32ba68fbef0/a7688/tips.webp"
      },
      {
        "title": "Nutrition",
        "content": "Weight gain is caused by an imbalance between energy intake [from your diet] and energy expenditure [through activities of daily living and exercise]. Therefore, you can lose weight by cutting down on your energy intake or increasing your energy expenditure, or better still a combination of the two.",
        "image": "https://drmohans.com/static/734ce3c963fd9cc80244b4b9d6796522/715e2/SM683671.webp"
      },
      {
        "title": "Tips",
        "content": "Tips to lose weight\nFollow the commandments to rein in cravings. Be strict with three keys—Right Attitude, Planning and Determination which will help you sail through any occasion or party without gaining unwanted weight.\nAvoid skipping meals before a party\nEat something substantial (fibre rich food like oat meal, grams, bran cereal) an hour before you go to the party. This will fill you up and when you arrive, you can eat light.\nDo not fast all day and then binge at the party. Eat your regular meals so that you don’t overindulge.",
        "image": "https://drmohans.com/static/a13fe4239126a2abaa5be32ba68fbef0/a7688/tips.webp"
      }
    ],
    "highlights": [],
    "faqs": []
  },
  {
    "slug": "diabetes-physiotherapy",
    "route": "/patient-care/diabetes-physiotherapy",
    "title": "Physiotherapy and Diabetes",
    "category": "Lifestyle, Metabolic & Precision Care",
    "bannerImage": "https://drmohans.com/static/c69b8eec0d8661be0e8668ac47b0e62b/0d292/207789175_l_normal_none.webp",
    "summary": "Diabetes is more than just a number on your glucose meter. It is a condition that affects millions worldwide. With high blood sugar levels, the body struggles with insulin production and response. This can lead to seriou",
    "sections": [
      {
        "title": "Physiotherapy and Diabetes",
        "content": "Diabetes is more than just a number on your glucose meter. It is a condition that affects millions worldwide. With high blood sugar levels, the body struggles with insulin production and response. This can lead to serious problems like circulation issues and nerve damage.\nBut there is hope. Physiotherapy can help you take control of your diabetes. At Dr. Mohan’s Diabetes Specialties Centre, we focus on personalized exercise plans and expert guidance. By adding physiotherapy to your care, you can improve your health and quality of life. Let’s look at how this approach can help.",
        "image": "https://drmohans.com/static/a281567ff75f23f9a7fba76399268a77/3f675/SM675298.webp"
      },
      {
        "title": "How Physiotherapy Helps Manage Diabetes",
        "content": "Physiotherapy plays an important role in diabetes care. It helps improve physical health and control blood sugar levels. Here’s how:\nLowering Blood Sugar: Exercise helps muscles use glucose better, lowering blood sugar and improving insulin response.\nWeight Control: Regular exercise helps manage weight, reducing diabetes complications.\nHeart Health: Aerobic activities support the heart, a key concern for people with diabetes.\nTailored Exercise Plans\nPhysiotherapists create exercise routines just for you. These include:\nAerobic Workouts: Activities like walking, cycling, or swimming to improve fitness.\nStrength Training: Resistance bands or weights to build muscle and improve insulin response.\nFlexibility Exercises: Stretches to keep joints healthy and mobile.\nMental Health Benefits\nExercise releases endorphins, improving mood and reducing stress. This makes physiotherapy essential for overall well-being.",
        "image": ""
      },
      {
        "title": "The Role of Dr. Mohan's Diabetes Specialties Centre in Diabetes Management",
        "content": "Dr. Mohan’s Diabetes Specialties Centre leads in diabetes care in India. Here’s what makes it special:\nA Complete Care Approach\nThe Centre combines medical care with innovative therapies. Each patient gets a full health review that covers lifestyle, diet, and physical health.\nEmpowering Patients\nEducation is key. Workshops and support groups help patients learn how to manage their condition and stay healthy.\nPrevention and Early Action\nThe Centre focuses on catching problems early. Regular check-ups help stop complications before they become serious.\nPhysiotherapy Integration\nPhysiotherapy is central to care here. Experts design exercise plans to improve movement, manage symptoms, and reduce risks like nerve damage and joint pain.",
        "image": ""
      },
      {
        "title": "Types of Physiotherapy Techniques at Dr. Mohan’s",
        "content": "Dr. Mohan’s Centre uses different physiotherapy methods to suit each patient. These include:\nManual Therapy\nThis hands-on method eases pain and boosts circulation, helpful for those with poor blood flow.\nTherapeutic Exercise\nCustom workouts build strength, improve flexibility, and enhance overall fitness.\nAquatic Therapy\nWater-based exercises reduce joint strain while offering resistance. This is great for people with joint pain or nerve issues.\nPosture and Movement Tips\nLearning good posture and movement helps prevent injuries and supports daily activities.\nWax Therapy\nWax therapy is used to relieve joint stiffness and pain. Warm wax soothes affected areas, improves blood flow, and reduces discomfort, making it especially helpful for diabetic patients with arthritis or joint stiffness.\nMobility Exercises in the IP Ward\nIn the inpatient (IP) ward, mobility exercises are tailored to help patients regain movement and independence. These include guided movements, stretching, and walking exercises designed to improve strength and flexibility while preventing complications from prolonged immobility.\nTraction\nTraction therapy is used to relieve pressure on joints and spine, promoting better alignment and reducing pain. This is particularly beneficial for patients experiencing back pain or joint strain due to diabetes-related complications.\nInterferential Therapy (IFT)\nIFT is a non-invasive treatment that uses electrical currents to reduce pain and inflammation. It helps improve circulation, manage neuropathic pain, and enhance muscle function, making it an effective tool in diabetes care.\nHere are key points on when people with diabetes should seek physiotherapy care:\nManaging Diabetic Neuropathy\nIf you experience numbness, tingling, or pain in your feet or hands due to nerve damage, physiotherapy can help improve blood flow, reduce discomfort, and restore mobility.\nFoot Care and Balance Issues\nPeople with diabetes are at risk of foot ulcers and balance problems. Physiotherapy can help strengthen muscles, improve balance, and teach safe foot exercises.\nJoint Stiffness (Diabetic Stiff Hand Syndrome)\nIf you notice stiffness in your hands, shoulders, or other joints, physiotherapy can improve flexibility, mobility, and function through guided stretches and exercises.\nPosture and Movement Issues\nDiabetes can cause posture and gait problems over time. Physiotherapy can help correct your posture and walking pattern to prevent strain and injuries.\nExercise Guidance for Blood Sugar Control\nPhysiotherapists can design safe and effective exercise routines tailored to help control blood sugar, improve strength, and support overall health.\nPost-Surgery or Injury Recovery\nIf you’ve had surgery or an injury, healing may be slower due to diabetes. Physiotherapy helps speed up recovery, reduce complications, and prevent further issues.\nChronic Pain or Frozen Shoulder\nConditions like frozen shoulder or chronic back and neck pain are common in people with diabetes. Physiotherapy can ease pain and restore movement through targeted treatments.\nObesity and Weight Management\nIf you’re overweight, physiotherapy can provide low-impact exercises that support weight loss without risking joint injuries or fatigue.\nPreventing Complications\nRegular physiotherapy can prevent complications like muscle weakness, poor circulation, or foot deformities by promoting healthy movement and exercises.\nStress and Mental Health Support\nManaging diabetes can be stressful, and physiotherapy often incorporates relaxation techniques like breathing exercises to reduce stress and improve well-being.\nAt Dr. Mohan’s Diabetes Specialties Centre, care is personalized. Experts guide you on how to include exercise in your routine. This helps you stay in control and reduce risks.\nManaging diabetes takes effort, but the rewards are worth it. Physiotherapy empowers you to live better and stay healthier. Make it a part of your plan—because every step you take leads to better health.",
        "image": ""
      }
    ],
    "highlights": [],
    "faqs": []
  },
  {
    "slug": "eye-care",
    "route": "/patient-care/eye-care",
    "title": "Eye Care",
    "category": "Complications & Organ Care",
    "bannerImage": "https://drmohans.com/static/7c91a7203af36a7384f3d065d6744aee/c9a52/eye-care-desktop-scaled.webp",
    "summary": "As diabetes affects millions of people worldwide, it is important to understand its impact on eye",
    "sections": [
      {
        "title": "Understanding Diabetic Retinopathy",
        "content": "As diabetes affects millions of people worldwide, it is important to understand its impact on eye\nhealth. Clear vision is essential for a vibrant life, and our dedicated team is here to help. With\nadvanced treatments and compassionate care, we are committed to protecting your eyes from\ndiabetes complications.\nWhy Eye Care is Important for Patients with Diabetes\nDiabetes can affect your eyes, leading to problems like diabetic retinopathy, which damages the\nretina (seeing part of the eye) over time. Regular eye exams are essential for catching any issues\nearly and preventing vision loss.\nBy having regular check-ups, you can spot problems before they get worse. The earlier you detect\nchanges, the better you can protect your vision. Managing your blood sugar levels also supports eye\nhealth, so keeping them stable is crucial.\nTaking care of your eyes is part of taking care of your whole health. Protecting your vision means you\ncan continue enjoying life with clear, vibrant sight.",
        "image": "https://drmohans.com/static/4c69b7016e45d8343b08f7dc0eeca45f/98830/Group-1000003140-2.webp"
      }
    ],
    "highlights": [
      {
        "title": "Diabetic Retinopathy",
        "description": "This is the most common eye problem related to diabetes. It happens when high blood sugar levels damage the blood vessels in the retina, which is the part of the eye that detects light and sends signals to the brain. In the early stages, patients with retinopathy may not show symptoms, but over time, it can lead to vision loss or blindness if left untreated. Regular eye exams are crucial for detecting it early.",
        "image": ""
      },
      {
        "title": "Cataracts",
        "description": "Cataracts occur when the lens of the eye becomes cloudy, leading to blurry vision. People with diabetes are at higher risk of developing cataracts at an earlier age. The condition can worsen over time, but can be easily restored with cataract surgery.",
        "image": ""
      },
      {
        "title": "Glaucoma",
        "description": "Glaucoma is a group of eye diseases that damage the optic nerve, often due to high pressure inside the eye. It can cause vision loss if untreated. Patients with diabetes are more likely to develop glaucoma, especially if they have retinopathy. Since glaucoma often has no symptoms in the early stages, regular eye exams are necessary to detect it.",
        "image": ""
      },
      {
        "title": "Diabetes Macular Oedema (DME)",
        "description": "Diabetes macular oedema occurs when fluid leaks into the macula, the part of the retina responsible for sharp, central vision. This can lead to blurred vision and, in some cases, vision loss. It is often associated with retinopathy and can be treated with medication, laser therapy, or surgery.",
        "image": ""
      },
      {
        "title": "Retinal Vein Occlusion",
        "description": "This occurs when a vein in the retina becomes blocked, causing fluid to build up and damage the retina. It can lead to vision loss if not treated promptly. Patients with diabetes are at an increased risk of retinal vein occlusion, so it is important to monitor eye health regularly.",
        "image": ""
      },
      {
        "title": "Dry Eyes",
        "description": "People with diabetes are more likely to develop dry eyes due to nerve damage that affects tear production. Dry eyes can cause discomfort, redness, and blurred vision. Managing blood sugar levels and using lubricating eye drops can help alleviate symptoms.",
        "image": ""
      },
      {
        "title": "Blurred Vision",
        "description": "High blood sugar levels can cause the lens in your eye to swell, leading to blurry vision. This is often temporary, but if blood sugar levels are not controlled, it can become a recurrent problem. Once blood sugar levels stabilize, the blurry vision usually clears up.\nIf you have diabetes, it is essential to have regular eye exams to detect these conditions early. Early intervention can help protect your vision and prevent severe complications.",
        "image": ""
      }
    ],
    "faqs": []
  },
  {
    "slug": "fitness",
    "route": "/patient-care/fitness",
    "title": "Fitness",
    "category": "Lifestyle, Metabolic & Precision Care",
    "bannerImage": "https://drmohans.com/static/fb80da55a59059ff998187752ee5580f/0d292/image-7.webp",
    "summary": "Diabetes mellitus is a metabolic disorder characterised by high blood glucose (sugar) levels. Diabetes cannot be cured, but it can often be managed with proper medical care, diet, and regular exercise.",
    "sections": [
      {
        "title": "Importance of Fitness",
        "content": "Diabetes mellitus is a metabolic disorder characterised by high blood glucose (sugar) levels. Diabetes cannot be cured, but it can often be managed with proper medical care, diet, and regular exercise.",
        "image": "https://drmohans.com/static/922f751482cf1f68821173ddec76675f/8803f/image-8.webp"
      },
      {
        "title": "Overview",
        "content": "Everybody benefits from regular exercise. If you have diabetes or are at a risk of diabetes it plays an even more important role in keeping you healthy.\nFor a person with diabetes exercise helps:\nInsulin to work better, which will improve your diabetes management\nYou control your weight\nLower your blood pressure\nReduce your risk of heart disease\nReduce stress\nRegular exercise is an important part of your diabetes management. If you are on insulin, it will help your insulin to work more efficiently and assist with your blood glucose control. However, if your diabetes is poorly controlled (i.e. fasting blood glucose levels greater than 14 mmol/L and urinary ketones) then it is best to avoid exercise until your blood glucose has settled. Exercise in these circumstances can actually elevate blood glucose and increase ketone production.\nPeople with diabetes are encouraged to exercise regularly for better blood sugar control and to reduce the risk of cardiovascular diseases. The reason for this is that muscles which are working, use more glucose than those that are resting.\nMuscle movement leads to greater sugar uptake by muscle cells and lower blood sugar levels. Exercise is the common term used to describe any bodily activity that enhances or maintains physical fitness and overall health and wellness.",
        "image": "https://drmohans.com/static/dae40a21979931f37c82137307e24fcb/5fdd2/image-9.webp"
      },
      {
        "title": "Treatments and Procedures",
        "content": "A gym can help with weight loss as well as help you make new friends\nA gym is an ideal setting for people with diabetes who want to lead a healthy and active lifestyle.\nBy going to the gym, you can access a wide range of high-end sports equipment to help you stay healthy and achieve your fitness goals.\nThey also have the benefit of being in an environment where they can socialise with others, get advice on weight loss, strength building and blood glucose control.",
        "image": "https://drmohans.com/static/67e79b238c755bd7b1bfcb492abbbe60/306b7/woman-training-gym.webp"
      }
    ],
    "highlights": [],
    "faqs": [
      {
        "question": "Why is exercise important?",
        "answer": "As well as strengthening the cardiovascular system and the body’s muscles, many people exercise to keep fit, lose or maintain a healthy weight, sharpen their athletic skills, or purely for enjoyment. Frequent and regular physical exercise is recommended for people of all ages as it boosts the immune system and helps protect against conditions such as:\nHeart disease\nStroke\nType 2 diabetes\nCancer and other major illnesses\nIn fact, it is known to cut your risk of major chronic illnesses/diseases by up to 50% and reduce your risk of early death by up to 30%. Other health benefits of exercising on a regular basis include:\nImproves mental health\nBoosts self-esteem/confidence\nEnhances sleep quality and energy levels\nCuts risk of stress and depression\nProtects against dementia and Alzheimer’s disease\nFurthermore, exercise is free, can be carried out anywhere at any time and has an immediate effect on your health."
      },
      {
        "question": "What counts as exercise?",
        "answer": "Aerobic activity at moderate intensity basically means exercising at a level that raises your heart rate and makes you sweat. This includes a multitude of sports. For example:\nFast-paced walking\nLight jogging\nBike riding\nRowing\nPlaying doubles tennis or badminton\nWater aerobics\nCutting the grass, cleaning your home and other daily chores such as shopping don’t count towards your 150 minutes of weekly exercise as advances in technology have made these activities far less demanding on the body than for previous generations, who were naturally more active through work and manual labour. However, the less time you spend sitting down, the better it will be for your health. Sedentary behaviour, such as sitting or lying down for long periods, increases your risk of weight gain and obesity, which in turn, may also up your risk of chronic diseases such as heart disease and diabetes."
      },
      {
        "question": "How much exercise is enough if you have Type 2 Diabetes?",
        "answer": "If you have type II diabetes, you should aim for about 30 minutes of exercise at least five days a week, according to the Dr.Mohan’s Diabetes Specialities Centre. However, if you’re like many newly diagnosed type 2 diabetes, you may not have exercised in a long time if ever.\nIf that’s the case, it’s fine to start slow and work up. In fact, until you get a feel for how exercise affects your blood sugar (and until you get your doctor’s clearance), it might be a good idea for most newly diagnosed patients to take it slow."
      },
      {
        "question": "Are there any precautions I should take when it comes to exercise?",
        "answer": "There are some exercise precautions which people with diabetes must take; however, when done safely, exercise is a valuable aid to optimal health.\nExercise precautions are designed to help people with diabetes avoid problems which can result from unwise exercise choices.\nHypoglycemia can occur if a person who is taking blood sugar lowering medication has:\nEaten too little carbohydrate (fruit, milk, starch) relative to the exercise.\nTaken too much medication relative to the exercise\nThe combined effect of food and medication imbalances relative to the exercise\nThose who do not take diabetes medication do not need to take these precautions. Drink plenty of water before, during and after exercise to stay well-hydrated"
      }
    ]
  },
  {
    "slug": "foot-care",
    "route": "/patient-care/foot-care",
    "title": "Diabetes Foot Care",
    "category": "Complications & Organ Care",
    "bannerImage": "https://drmohans.com/static/cfe289c61989c52d426e0af42158c923/90f37/Group-1000003287-2.webp",
    "summary": "The foot is one of the major organs that can get affected by diabetes. The Foot Clinic at Dr. Mohan’s Diabetes Specialities Centre is fully equipped with facilities for early detection and diagnosis of diabetes foot comp",
    "sections": [
      {
        "title": "Understanding Diabetes Foot Care",
        "content": "The foot is one of the major organs that can get affected by diabetes. The Foot Clinic at Dr. Mohan’s Diabetes Specialities Centre is fully equipped with facilities for early detection and diagnosis of diabetes foot complications.",
        "image": "https://drmohans.com/static/74a786855fbf4f9959c91d8b990dd9dd/f4705/Rectangle-10-1.webp"
      }
    ],
    "highlights": [
      {
        "title": "Foot examination",
        "description": "A routine foot examination to check for early symptoms of neuropathy (a condition where the nerves get affected), ischemia (reduced blood supply), deformities in the foot, callus formations resulting from neuropathy and infection and necrosis is done at the Foot Clinic of Dr. Mohan’s Diabetes Specialities Centre.",
        "image": "https://drmohans.com/static/90cd83b3a847195899ebe628d4dc7d3e/fd489/Rectangle-2443-1.webp"
      },
      {
        "title": "Biothesiometry",
        "description": "Biothesiometer helps to detect and quantify loss of foot sensation in patients with diabetes.",
        "image": "https://drmohans.com/static/aff94e418487e394c181e4b9c7195aad/fd489/Rectangle-2442-1.webp"
      },
      {
        "title": "Doppler",
        "description": "Doppler helps in detection of decreased blood circulation in the foot(ischaemia).",
        "image": "https://drmohans.com/static/8e7b782261d3c91a6347b91a6347368f/fd489/106942374_m_normal_none-2.webp"
      },
      {
        "title": "Foot pressure distribution measurement",
        "description": "Foot pressure distribution measurement system is used for measuring the pressures in regions of the foot that are prone to getting calluses and corns. This instrument is also used for designing special diabetic footwear that effectively redistributes the pressures, thereby preventing the formation of calluses and corns.",
        "image": "https://drmohans.com/static/ffd26423404a11f8540ebcb7029805e3/fd489/29766673_l_normal_none-1.webp"
      }
    ],
    "faqs": []
  },
  {
    "slug": "hypoglycemia",
    "route": "/patient-care/hypoglycemia",
    "title": "Hypoglycemia",
    "category": "Specialized Diabetes Management",
    "bannerImage": "https://drmohans.com/static/e01d5428d15316d40e270dadf5e608bb/0d292/image-5.webp",
    "summary": "Hypoglycemia is a clinical state with low glucose concentration in the blood, usually associated with giddiness, weakness, anxiety, irritability, hunger, palpitation, blurred vision, headache, inability to concentrate, l",
    "sections": [
      {
        "title": "Understanding Hypoglycemia in Diabetes",
        "content": "Hypoglycemia is a clinical state with low glucose concentration in the blood, usually associated with giddiness, weakness, anxiety, irritability, hunger, palpitation, blurred vision, headache, inability to concentrate, loss of memory, and in severe cases, paralysis, seizures or coma. Patients with diabetes start getting symptoms of hypoglycemia when the sugar levels drop below 70 mg/dl but this can vary widely from person to person. Hypoglycemia usually occurs when a meal is missed or delayed, following unaccustomed heavy exercise or when too high a dose of insulin or diabetes tablets is taken in error.\nManagement of hypoglycemia is important and the patients are advised to carry an ID card stating that they have diabetes to avail help in case of any emergencies. If the patient is conscious, oral glucose (20-30g) in the form of sugar, candy or orange juice can be given. If the patient is unconscious, medical help should be sought immediately.",
        "image": "https://drmohans.com/static/2034477887032b4a2f24298b11f90926/3c3bf/image-6.webp"
      },
      {
        "title": "Prevention",
        "content": "Maintain regularity in diet, insulin or diabetes tablets and exercise. Adhere to a five-meal pattern every day. Do regular blood glucose monitoring. Always carry sugar, candy etc. wherever you go.\nIf advised by your doctor, keep glucagon available at home for use in case of emergency. When you are going out, always carry an identification card.",
        "image": ""
      }
    ],
    "highlights": [],
    "faqs": []
  },
  {
    "slug": "insulin-management",
    "route": "/patient-care/insulin-management",
    "title": "Insulin Management",
    "category": "Specialized Diabetes Management",
    "bannerImage": "https://drmohans.com/static/3a8af66684d8a25ff07ca7582da596d3/0d292/image-4.webp",
    "summary": "Based on the type of diabetes and the level of sugar control, certain patients may be suggested to start insulin treatment. In addition to timely initiation, regular adjustment of insulin doses based on the sugar levels ",
    "sections": [
      {
        "title": "Understanding Insulin Management for Diabetes",
        "content": "Based on the type of diabetes and the level of sugar control, certain patients may be suggested to start insulin treatment. In addition to timely initiation, regular adjustment of insulin doses based on the sugar levels is critical for improving glycemic control and preventing diabetes-related complications.\nBased on the pattern of sugar levels, different insulin regimen can be used. The various types of insulin available today differ in their onset and duration of action as well as the cost. The expert diabetes consultants at Dr Mohan’s Diabetes Specialities Centre are at hand to help patients choose the best possible insulin regimens for their glucose profile and lifestyle- a perfect example of the personalized care that we offer.\nIn certain patients. The Continuous Subcutaneous Insulin Infusion pump (CSII) may be an attractive alternative to multiple daily insulin injections. At Dr Mohan’s Diabetes Specialities Centre, we provide patients with the latest information regarding the insulin pump and other recent advances in the field and also provide education and training to help them make the best possible use of these technologies.",
        "image": "https://drmohans.com/static/f55cc31fc220ca547bd425f8fd829f02/58783/image.webp"
      },
      {
        "title": "INSULIN PUMP THERAPY",
        "content": "Insulin pumps have been shown to improve glucose control for patients who are on multiple doses of insulin and it can provide a better quality of life. An insulin pump delivers a small amount of insulin continuously around the clock. This can lead to major improvements in blood glucose control and offers a higher standard in diabetes management.",
        "image": ""
      }
    ],
    "highlights": [],
    "faqs": []
  },
  {
    "slug": "ip-facility",
    "route": "/patient-care/ip-facility",
    "title": "IP Facility",
    "category": "Inpatient, Surgical & Home Care",
    "bannerImage": "https://drmohans.com/static/aa3ad1a62492a87dd75a0abf477d0d01/377d9/Rectangle-2446-9.webp",
    "summary": "At Dr. Mohan’s Diabetes Specialties Centre, we give every patient the best care. Our 75-bed facility at the Gopalapuram is ready to meet all your health care needs. A team of experts creates personalized plans to help yo",
    "sections": [
      {
        "title": "Care You Can Trust",
        "content": "At Dr. Mohan’s Diabetes Specialties Centre, we give every patient the best care. Our 75-bed facility at the Gopalapuram is ready to meet all your health care needs. A team of experts creates personalized plans to help you during your stay.",
        "image": "https://drmohans.com/static/99268d4815067f2daf2f9c1d1e2f504b/8cf32/SM134989-1.webp"
      },
      {
        "title": "",
        "content": "At Dr. Mohan’s, we make sure you get the care, comfort, and support you need to recover from illness and stay healthy.",
        "image": ""
      }
    ],
    "highlights": [],
    "faqs": []
  },
  {
    "slug": "kidney-care",
    "route": "/patient-care/kidney-care",
    "title": "Kidney Care",
    "category": "Complications & Organ Care",
    "bannerImage": "https://drmohans.com/static/7280ff6892e921569441d29a94f6ef90/c9a52/kidney-care-scaled.webp",
    "summary": "Diabetes affects millions of people. But diabetes is not just about high blood sugar. It can also lead to kidney disease. Kidneys clean waste from the blood. When diabetes harms them, it causes serious problems.",
    "sections": [
      {
        "title": "Understanding Diabetic Kidney Care",
        "content": "Diabetes affects millions of people. But diabetes is not just about high blood sugar. It can also lead to kidney disease. Kidneys clean waste from the blood. When diabetes harms them, it causes serious problems.\nAt Dr. Mohan’s Diabetes Specialties Centre, we know managing both conditions can improve your life. With the right care and advice, you can stay healthy and avoid complications.",
        "image": "https://drmohans.com/static/67696a4e33a5b62d67176c3431eb27fc/d38a3/SM192713.webp"
      },
      {
        "title": "Treatments and Infrastructure",
        "content": "Dialysis is a procedure to substitute the normal functions of the kidney of patients with renal failure. Dialysis helps individuals to live productive and useful lives, even though their kidneys are not functioning normally.\nA dialysis unit is available to take care of patients who require the procedure. Our dialysis unit is best-equipped with facilities to manage patients with diabetes on regular hemodialysis. Dialysis unit ensures quality care from a highly trained clinical team of nephrologists, diabetologists, nutritionist and dialysis technicians.",
        "image": "https://drmohans.com/static/7ca35b8b6e0a857e81f0bec76fcb0d65/84ecb/147616286_l_normal_none-1.webp"
      }
    ],
    "highlights": [],
    "faqs": []
  },
  {
    "slug": "orthopedic",
    "route": "/patient-care/orthopedic",
    "title": "Orthopedic Care",
    "category": "Complications & Organ Care",
    "bannerImage": "https://drmohans.com/static/bdf3701d0eaedc11cf7e39ac7814bd7c/0d292/Group-1000003285.webp",
    "summary": "Managing diabetes involves more than just controlling blood sugar and eating right. Many overlook orthopaedic care , a key part of diabetes management. Diabetes can weaken bones and joints, leading to serious problems.",
    "sections": [
      {
        "title": "Understanding Diabetes Orthopaedic Conditions",
        "content": "Managing diabetes involves more than just controlling blood sugar and eating right. Many overlook orthopaedic care , a key part of diabetes management. Diabetes can weaken bones and joints, leading to serious problems.\nAt Dr. Mohan’s Diabetes Specialties Centre , we combine diabetes care with expert orthopaedic treatment. This unique approach helps patients stay healthy, active, and mobile. Here’s how we tackle the special challenges of diabetes and orthopaedic health.",
        "image": "https://drmohans.com/static/b4c8972fedf7ce5e65b75c325dac0969/27a57/CG341472.webp"
      }
    ],
    "highlights": [],
    "faqs": []
  },
  {
    "slug": "pharmacy",
    "route": "/patient-care/pharmacy",
    "title": "Pharmacy",
    "category": "Diagnostics & Clinical Support",
    "bannerImage": "https://drmohans.com/static/0da736b0ebbc949782b10d401f234ff8/58535/pharmacy-desktop-scaled.webp",
    "summary": "At Dr. Mohan’s Diabetes Specialities Centre, we understand that managing diabetes requires reliable access to high-quality medications and health products. Our in-house pharmacy is designed to provide a seamless and conv",
    "sections": [
      {
        "title": "About Pharmacy",
        "content": "At Dr. Mohan’s Diabetes Specialities Centre, we understand that managing diabetes requires reliable access to high-quality medications and health products. Our in-house pharmacy is designed to provide a seamless and convenient experience for all your diabetes care needs.\nWhy Choose Dr. Mohan’s Pharmacy?\nComprehensive Diabetes Medications:\nFrom oral medications to insulin, we offer a wide range of trusted diabetes drugs to support effective treatment.\nDiabetes Care Essentials:\nShop for glucometers, test strips, lancets, and other diabetes management supplies all in one place.\nHealth Supplements:\nBoost your well-being with a curated selection of vitamins, minerals, and nutritional supplements tailored for diabetes care.\nConvenient Prescription Refills:\nRefill your prescriptions with ease through our pharmacy, with options for in-store pickup or doorstep delivery.\nTrusted Quality:\nEvery product at Dr. Mohan’s Pharmacy meets the highest quality standards to ensure safety and efficacy for our patients.",
        "image": "https://drmohans.com/static/e372f419e753fdca49681c8c28bcc9a4/68887/196416553_l_normal_none-1.webp"
      },
      {
        "title": "Shop Online or Visit Us",
        "content": "Enjoy the convenience of shopping for your diabetes care essentials online or visiting one of our state-of-the-art pharmacies at Dr. Mohan’s Diabetes Specialities Centre. Our dedicated team is here to assist you with expert advice and personalized care.",
        "image": ""
      },
      {
        "title": "Doorstep Delivery Service",
        "content": "We understand the importance of timely access to medications and supplies. That’s why we offer reliable home delivery services, ensuring you never miss a dose or run out of essentials.",
        "image": ""
      },
      {
        "title": "Your Partner in Diabetes Care",
        "content": "At Dr. Mohan’s Pharmacy, we’re more than just a pharmacy—we’re your partner in managing diabetes effectively. Trust us to deliver quality, convenience, and care every step of the way.",
        "image": ""
      },
      {
        "title": "Explore Our Range of Products:",
        "content": "Prescription Medications\nDiabetes Management Devices\nInsulin and Injection Supplies\nNutritional Supplements\nPersonal Care and Wellness Products",
        "image": ""
      },
      {
        "title": "Contact Us Today",
        "content": "For inquiries or assistance, reach out to our friendly pharmacy team. Together, let’s make diabetes management simpler and more effective.",
        "image": ""
      }
    ],
    "highlights": [],
    "faqs": []
  },
  {
    "slug": "pregnancy",
    "route": "/patient-care/pregnancy",
    "title": "Pregnancy Gestational Diabetes",
    "category": "Specialized Diabetes Management",
    "bannerImage": "https://drmohans.com/static/09943113c35ab78a12a74a4011de57ab/6fdfc/Group-1000003285-2.webp",
    "summary": "Pregnancy is a time of great joy, but for women with diabetes, it brings extra challenges. At Dr. Mohan’s Diabetes Specialties Centre, we understand these challenges. Our team helps you manage your diabetes and have a he",
    "sections": [
      {
        "title": "Pregnancy Care",
        "content": "Pregnancy is a time of great joy, but for women with diabetes, it brings extra challenges. At Dr. Mohan’s Diabetes Specialties Centre, we understand these challenges. Our team helps you manage your diabetes and have a healthy pregnancy.\nWhat is Gestational Diabetes?\nGestational Diabetes Mellitus (GDM) is one of the most common conditions we treat. It is a type of diabetes that only happens during pregnancy. It occurs when the body cannot make enough insulin to meet the extra needs during pregnancy. This causes high blood sugar levels. It can affect the mother’s health and the baby’s development. It is most common in the second or third trimester. While it usually goes away after delivery, it must be carefully monitored during pregnancy.\nSymptoms of Gestational Diabetes\nMany women don’t feel any symptoms, which is why testing is so important. Some signs may include:\nIncreased thirst\nFrequent urination\nFatigue\nBlurred vision\nBut many women may not notice any changes. This is why doctors recommend regular glucose tests for all pregnant women.",
        "image": "https://drmohans.com/static/de50df976f143656756edd4eb3310b77/420d3/SM671675.webp"
      },
      {
        "title": "Managing Gestational Diabetes at Dr. Mohan's Diabetes Specialties Centre",
        "content": "Managing Gestational Diabetes at Dr. Mohan’s Diabetes Specialties Centre\nAt Dr. Mohan’s Diabetes Specialties Centre, we offer expert care to help you manage GDM and ensure a healthy pregnancy. Our approach includes:\nRegular Blood Sugar Monitoring\nKeeping track of blood sugar levels is key. Our team will guide you on how and when to check your glucose levels.\nDietary Counseling\nOur expert dietitians will create a personalized meal plan. Healthy eating helps keep blood sugar stable. We focus on balanced meals that are rich in nutrients.\nExercise Recommendations\nStaying active is important. We suggest light activities, like walking, that help regulate blood sugar and keep you healthy.\nInsulin Therapy\nIf needed, insulin injections may be prescribed. This helps control blood sugar levels if diet and exercise alone are not enough.\nRegular Check-ups\nFrequent visits help ensure your blood sugar stays within healthy limits. We will monitor both your health and your baby’s development.\nTips for Managing Gestational Diabetes\nCheck Blood Sugar Often\nRegular checks help you understand how your body reacts to different foods and activities.\nEat a Balanced Diet\nFocus on whole grains, vegetables, lean proteins, and healthy fats. Avoid sugary snacks and drinks.\nStay Active\nGentle exercise helps improve insulin sensitivity. Walking or prenatal yoga are great choices.\nManage Stress\nStress can raise blood sugar. Practice deep breathing or meditation to keep calm.\nFollow Your Doctor’s Advice\nStick to the plan your healthcare team gives you. They will adjust your treatment as needed.\nGestational Diabetes requires careful management, but with the right support, you can have a healthy pregnancy. At Dr. Mohan’s Diabetes Specialties Centre, we provide expert care tailored to your needs. From regular monitoring to personalized meal plans, we help ensure both you and your baby stay healthy.\nWith the right care, you can enjoy a safe, healthy pregnancy.",
        "image": "https://drmohans.com/static/d2b6c1a7da557122a208e8455a27ec8b/75662/Group-1000003215.webp"
      }
    ],
    "highlights": [],
    "faqs": []
  },
  {
    "slug": "stress-management",
    "route": "/patient-care/stress-management",
    "title": "Stress Management",
    "category": "Lifestyle, Metabolic & Precision Care",
    "bannerImage": "https://drmohans.com/static/7f84fb96ae5a13e434f6eb1f8aff3f27/fd3d1/Group-1000004186.webp",
    "summary": "The Department of Stress Management has been instituted to investigate the psychosocial aspects of diabetes, which may influence the prescribed regimen of self-care, and to conduct interventions for better self-managemen",
    "sections": [
      {
        "title": "Understanding Diabetes Stress Management",
        "content": "The Department of Stress Management has been instituted to investigate the psychosocial aspects of diabetes, which may influence the prescribed regimen of self-care, and to conduct interventions for better self-management of diabetes, its complications and related disorders.",
        "image": "https://drmohans.com/static/f55cc31fc220ca547bd425f8fd829f02/58783/image.webp"
      },
      {
        "title": "Diagnosis and Tests",
        "content": "The three most important problems for patients with diabetes are stress, anxiety and depression. Generally, we undertake a psychological evaluation of the above-mentioned problems, for appropriate interventions. Remedial measures for behavioural change include patient-education, skills-development and motivation through counselling, as well as, relaxation techniques, viz., deep-breathing, progressive muscle relaxation and biofeedback. If not managed properly, stress could adversely affect health outcomes and lead to poor quality of life.\nIn short, the Department of Stress Management and Counseling seeks to achieve their goals through a combination of behaviour therapy and stress management strategies; their main aims include:\nEnhancing self-esteem and self-sufficiency\nImproving coping skills\nPromoting a structured lifestyle, and\nIdentifying diabetes-related issues and their management.",
        "image": ""
      }
    ],
    "highlights": [],
    "faqs": [
      {
        "question": "Who requires counselling?",
        "answer": "Newly detected\nPatients with recurrent high/low sugars\nType-1 diabetes patients\nStressed out-patients\nPatients with complications."
      },
      {
        "question": "Is counselling required for newly diagnosed?",
        "answer": "Due to its chronic nature\nDemands and challenges of managing diabetes on a daily basis\nCompliance with the treatment regimen, apart from managing daily hassles.\nNecessary lifestyle changes that have to be made"
      },
      {
        "question": "Is there a relationship between stress and sugar levels?",
        "answer": "Yes, since stress hormones elevate blood sugars and antagonize the action of insulin. Stress also leads to poor compliance with the regimen and harmful health behaviours such as stress-eating, smoking and alcohol all of which have a harmful impact on blood sugar. If not managed properly, stress could adversely affect health outcomes and lead to poor quality of life."
      }
    ]
  },
  {
    "slug": "weight-loss",
    "route": "/patient-care/weight-loss",
    "title": "Weight Loss",
    "category": "Lifestyle, Metabolic & Precision Care",
    "bannerImage": "https://drmohans.com/static/695a7fd8c94958d1266ead006e431a7c/fd3d1/Group-1000003319.webp",
    "summary": "Obesity is a chronic disorder with multiple serious health complications. Previously it used to be a concern only for developed countries, but now it is becoming a problem for developing countries as well. There is a glo",
    "sections": [
      {
        "title": "Understanding Diabetes Weight Loss",
        "content": "Obesity is a chronic disorder with multiple serious health complications. Previously it used to be a concern only for developed countries, but now it is becoming a problem for developing countries as well. There is a global epidemic of obesity with prevalence as high as 30 to 40% in a few regions. In India, approximately 139 million people are obese (INDIAB study). Obesity impairs quality of life and reduces life expectancy. All the effects and complications of obesity appear at a lower body weight and a younger age in Indians as compared to the west.",
        "image": "https://drmohans.com/static/f55cc31fc220ca547bd425f8fd829f02/58783/image.webp"
      },
      {
        "title": "Weight Reduction Tips",
        "content": "Follow these commandments to rein in cravings. Be strict with three key things which will help you sail through any occasion or party without gaining unwanted weight – Right Attitude, Planning and Determination.",
        "image": ""
      },
      {
        "title": "Nutrition for Weight Loss",
        "content": "Weight gain is caused by an imbalance between your energy intake [ from your diet] and your energy expenditure [ through activities of daily living and exercise]. Therefore, you can lose weight by cutting down on your energy intake or increasing your energy expenditure, or better still a combination of the two.\nBasic rules for a weight loss diet",
        "image": ""
      }
    ],
    "highlights": [],
    "faqs": []
  },
  {
    "slug": "surgeries",
    "route": "/surgeries",
    "title": "Surgical Services",
    "category": "Inpatient, Surgical & Home Care",
    "bannerImage": "https://drmohans.com/static/df67d372e78277c1c489b43c9699ca35/0d292/surgical-services.webp",
    "summary": "Advanced surgical care with a patient-first approach and a focus on safety, precision and faster recovery for people with diabetes.",
    "sections": [
      {
        "title": "Services at Dr. Mohan's",
        "content": "Dr. Mohan’s Diabetes Specialties Centre in Chennai is renowned for its advanced diabetes care and surgical expertise. Specializing in managing complex diabetic conditions, the centre is committed to providing holistic and tailored surgical services to ensure optimal outcomes for patients.",
        "image": "https://drmohans.com/static/e3c858d444d325feb10e01402e107801/043ed/Untitled-design-3.webp"
      }
    ],
    "highlights": [
      {
        "title": "Expert Surgeons",
        "description": "Highly experienced surgical specialists trained in diabetic peri-operative safety.",
        "image": ""
      },
      {
        "title": "Modern OT & Laparoscopic Suite",
        "description": "State-of-the-art operating theatres with glycemic-controlled surgical protocols.",
        "image": ""
      },
      {
        "title": "Ophthalmic & Cataract Surgery",
        "description": "Specialized phacoemulsification and vitreo-retinal surgical care.",
        "image": ""
      },
      {
        "title": "Foot & Limb Salvage Procedures",
        "description": "Specialized vascular, reconstructive and podiatric surgical interventions.",
        "image": ""
      }
    ],
    "faqs": []
  },
  {
    "slug": "sleep-health-circadian",
    "route": "/department-of-sleep-health-circadian",
    "title": "Sleep Health & Circadian",
    "category": "Lifestyle, Metabolic & Precision Care",
    "bannerImage": "https://drmohans.com/static/7f84fb96ae5a13e434f6eb1f8aff3f27/fd3d1/Group-1000004186.webp",
    "summary": "Evidence-based sleep medicine and circadian rhythm care addressing how internal biological clocks influence blood glucose and metabolic health.",
    "sections": [
      {
        "title": "Department of Circadian & Sleep Health",
        "content": "Department of Circadian & Sleep Health\nThe Department of Circadian & Sleep Health focuses on understanding how the body’s internal clock and sleep patterns influence diabetes and overall metabolic health. It also addresses how correcting sleep-related disorders can significantly improve long-term health outcomes.\nMany individuals experience fatigue, poor concentration, snoring, disturbed sleep, or difficulty controlling blood sugar—often without realising that the underlying cause may be a sleep or circadian rhythm disorder.\nThis department is dedicated to identifying and managing these conditions through evidence-based sleep medicine and circadian health care.\nWhy Circadian & Sleep Health Matters\nModern lifestyles have significantly disrupted natural sleep patterns. Factors such as late-night screen exposure, irregular meal timings, stress, shift work, poor sleep habits, and inadequate sunlight exposure can disturb the body’s internal biological clock—known as the circadian rhythm.\nDisruption of this rhythm can lead to:\nPoor diabetes control\nWeight gain and obesity\nInsulin resistance\nHigh blood pressure\nFatigue and low energy\nMood disturbances and brain fog\nReduced concentration and productivity\nHormonal imbalance\nIncreased cardiovascular risk\nResearch has consistently shown strong links between poor sleep and conditions such as type 2 diabetes, obesity, fatty liver disease, hypertension, and metabolic syndrome.\nWhat is Circadian Rhythm?\nThe circadian rhythm is the body’s natural 24-hour internal clock that regulates essential physiological functions, including:\nSleep–wake cycles\nHormone release\nBlood sugar regulation\nAppetite and digestion\nBody temperature\nEnergy levels\nCell repair and recovery\nThis system is primarily influenced by light exposure and coordinates the functioning of various organs. When aligned, the body performs optimally; when disrupted, it negatively impacts both physical and mental health.\nSigns of Sleep or Circadian Disorders\nYou may benefit from evaluation if you experience:\nLoud or habitual snoring\nPersistent morning fatigue despite adequate sleep\nExcessive daytime sleepiness\nDifficulty falling or staying asleep\nFrequent nighttime awakenings\nMorning headaches\nNocturnal urination\nDifficulty concentrating\nIrritability or mood changes\nBrain fog and reduced productivity\nPoor blood sugar control despite treatment\nUnintended sleep episodes during inactivity\nObserved pauses in breathing during sleep\nShift work–related sleep disturbances\nJet lag or irregular sleep patterns\nSnoring and Sleep Apnoea\nWhile occasional snoring may be harmless, persistent loud snoring can indicate Obstructive Sleep Apnoea (OSA) .\nOSA occurs when the airway repeatedly collapses during sleep, causing interruptions in breathing and reduced oxygen levels.\nCommon symptoms include:\nLoud snoring\nChoking or gasping during sleep\nMorning fatigue\nDry mouth on waking\nPoor concentration\nMemory issues\nResistant diabetes or hypertension\nMany individuals with diabetes and obesity may have undiagnosed sleep apnoea. Timely diagnosis and treatment can significantly improve:\nSleep quality\nEnergy levels\nBlood sugar control\nBlood pressure\nCardiovascular health\nOverall quality of life\nDiabetes and Sleep: The Hidden Link\nSleep plays a critical role in glucose metabolism. Poor sleep can:\nIncrease insulin resistance\nRaise fasting blood glucose levels\nIncrease appetite and cravings\nElevate stress hormones such as cortisol\nPromote weight gain\nWorsen HbA1c levels\nEven short-term sleep deprivation can impair insulin sensitivity. Individuals with untreated sleep disorders often struggle to achieve optimal glycaemic control despite medication and dietary management.\nServices Offered\nSleep & Circadian Health Consultation\nComprehensive evaluation of sleep patterns, lifestyle factors, circadian rhythm, and metabolic health.\nSleep Disorder Evaluation\nObstructive Sleep Apnoea (OSA)\nInsomnia\nCircadian rhythm disorders\nShift work sleep disorder\nExcessive daytime sleepiness\nSnoring-related conditions\nSleep Apnoea Screening\nClinical evaluation and recommendation for diagnostic sleep studies when indicated.\nCircadian Health Assessment\nAssessment of how light exposure, meal timing, exercise, and lifestyle influence metabolic health.\nLifestyle & Behavioural Sleep Therapy\nSleep hygiene optimisation\nStructured bedtime routines\nLight exposure management\nMeal timing strategies\nStress management techniques\nScreen exposure reduction\nDiabetes & Sleep Optimisation\nIntegrated care for managing metabolic disturbances associated with sleep disorders.\nENT & Airway Evaluation\nAssessment of structural causes of snoring and sleep-disordered breathing.\nCPAP Therapy Guidance\nSupport and follow-up for patients requiring CPAP treatment for sleep apnoea.\nWho Should Consult?\nIndividuals with habitual snoring\nPersistent fatigue despite adequate sleep\nDiabetes with poor glycaemic control\nNight shift workers\nChronic fatigue or daytime sleepiness\nObesity or metabolic syndrome\nResistant hypertension\nInsomnia or irregular sleep schedules\nFrequent jet lag\nObserved breathing pauses during sleep\nFrequently Asked Questions\nCan poor sleep affect blood sugar levels?\nYes. Poor sleep reduces insulin sensitivity and worsens glucose control.\nWhy do I feel tired despite sleeping?\nThis may indicate poor sleep quality due to conditions like sleep apnoea or circadian disruption.\nIs snoring dangerous?\nPersistent loud snoring may indicate sleep apnoea, which increases the risk of cardiovascular and metabolic diseases.\nWhat is a sleep study?\nA diagnostic test that monitors breathing, oxygen levels, heart rate, and brain activity during sleep.\nCan treating sleep disorders improve diabetes?\nYes. Treatment can improve insulin sensitivity, HbA1c levels, and overall metabolic health.\nHow much sleep is required?\nMost adults need 7–9 hours of quality sleep per night.\nDoes screen time affect sleep?\nYes. Blue light suppresses melatonin and delays sleep onset.\nDoes shift work affect health?\nYes. It disrupts circadian rhythm and increases the risk of metabolic and cardiovascular conditions.\nSimple Ways to Improve Sleep Health\nMaintain a consistent sleep schedule\nGet early morning sunlight exposure\nLimit screen time before bed\nAvoid heavy meals late at night\nExercise regularly\nReduce evening caffeine intake\nCreate a dark, quiet sleep environment\nSeek medical advice for persistent symptoms\nDr. Mahalakshmi Rangabashyam Shetty is a Consultant in Circadian & Sleep Health at Dr. Mohan’s Diabetes Specialities Centre. She is an experienced ENT and Head & Neck specialist with international expertise in sleep medicine, circadian disorders, otology, and thyroid and parathyroid surgery.\nShe has trained at leading institutions including Singapore General Hospital, National Cancer Centre Singapore, and SingHealth Duke-NUS Head & Neck Centre, with over a decade of clinical experience.\nHer clinical focus includes sleep disorders, circadian rhythm health, snoring, obstructive sleep apnoea, and integrated approaches to improving quality of life. She is actively involved in research, education, and quality improvement initiatives, with multiple international publications to her credit.",
        "image": ""
      }
    ],
    "highlights": [],
    "faqs": []
  },
  {
    "slug": "precision-diabetes",
    "route": "/precision-diabetes",
    "title": "Precision Diabetes",
    "category": "Specialized Diabetes Management",
    "bannerImage": "https://drmohans.com/static/82c0b11ed8bc02b94c16fa989bf81cee/0d292/precision-dia.webp",
    "summary": "Personalized medicine, genetic profiling, and tailored therapies based on your specific risk factor profile and clinical phenotype.",
    "sections": [
      {
        "title": "Dr. Mohan’s launches Precision Diabetes Treatment in India",
        "content": "A revolutionary approach to managing diabetes. Medical practices, testing, decisions and treatments tailored to individual patient level. Tests and therapies made based on specific risk factor profile and health history obtained from genetic profiling.",
        "image": "https://drmohans.com/static/9cd3ae3dcc4f37052d0dcda693a79db1/1dd7a/Group-1000003334.webp"
      }
    ],
    "highlights": [],
    "faqs": []
  },
  {
    "slug": "home-care",
    "route": "/home-care",
    "title": "Home Diabetes Care",
    "category": "Inpatient, Surgical & Home Care",
    "bannerImage": "https://drmohans.com/static/359058adfea9b4ceb450066d6ea26c9e/377d9/Group-1000003287-1.webp",
    "summary": "All your blood tests, nursing support, physiotherapy, and video/home consultations from the comfort of your home.",
    "sections": [
      {
        "title": "All your tests and consultations from the comfort of your home",
        "content": "At Dr. Mohan's, we extend specialist diabetes care directly to your doorstep. Our trained phlebotomists and home-care clinicians offer fasting and post-prandial sample collection, ECG, continuous glucose monitoring setup, foot care dressing, and specialist tele-consultations across our network.",
        "image": ""
      }
    ],
    "highlights": [],
    "faqs": []
  },
  {
    "slug": "diabetes-diet",
    "route": "/diabetes-diet",
    "title": "Diabetes Diet & Clinical Nutrition",
    "category": "Lifestyle, Metabolic & Precision Care",
    "bannerImage": "https://drmohans.com/static/d670fcd0d628d3674535a003a9bf12ab/c800c/SM672267.png",
    "summary": "Personalized, evidence-based clinical nutrition care by Registered Clinical Dietitians empowering individuals to prevent, manage, and reverse metabolic risk.",
    "sections": [
      {
        "title": "Clinical Nutrition Excellence — Nourish life. Transform health.",
        "content": "We don't just prescribe meal plans—we build sustainable Indian and global dietary lifestyles tailored to glycemic index, protein adequacy, cultural food habits, and continuous glucose monitoring feedback. Led by Registered Clinical Dietitians and Cardio-Metabolic Specialists across 14+ care areas.",
        "image": ""
      }
    ],
    "highlights": [
      {
        "title": "Precision Nutrition",
        "description": "Genomic and CGM-guided personalized dietary prescriptions.",
        "image": ""
      },
      {
        "title": "1:1 Registered Dietitians",
        "description": "Individualized Indian meal planning and diabetes remission support.",
        "image": ""
      }
    ],
    "faqs": []
  }
];
