export type Gender = 'male' | 'female';
export type ActivityLevel = 'vigorous' | 'moderate' | 'mild' | 'sedentary';
export type FamilyHistory = 'none' | 'one_parent' | 'both_parents';

export interface IdrsInput {
  age: number;
  gender: Gender;
  waistCm: number;
  activity: ActivityLevel;
  familyHistory: FamilyHistory;
}

export interface IdrsResult {
  score: number;
  category: 'Low Risk' | 'Moderate Risk' | 'High Risk';
  summary: string;
  breakdown: {
    ageScore: number;
    waistScore: number;
    activityScore: number;
    familyScore: number;
  };
}

/**
 * Official Dr. Mohan's / Madras Diabetes Research Foundation (MDRF)
 * Indian Diabetes Risk Score (IDRS) validated clinical scoring (0 to 100).
 */
export function calculateIdrsScore(input: IdrsInput): IdrsResult {
  const ageScore = input.age < 35 ? 0 : input.age <= 49 ? 20 : 30;

  let waistScore = 0;
  if (input.gender === 'male') {
    waistScore = input.waistCm < 90 ? 0 : input.waistCm <= 99 ? 10 : 20;
  } else {
    waistScore = input.waistCm < 80 ? 0 : input.waistCm <= 89 ? 10 : 20;
  }

  const activityScoreMap: Record<ActivityLevel, number> = {
    vigorous: 0,
    moderate: 10,
    mild: 20,
    sedentary: 30,
  };
  const activityScore = activityScoreMap[input.activity];

  const familyScoreMap: Record<FamilyHistory, number> = {
    none: 0,
    one_parent: 10,
    both_parents: 20,
  };
  const familyScore = familyScoreMap[input.familyHistory];

  const score = ageScore + waistScore + activityScore + familyScore;

  let category: IdrsResult['category'] = 'Low Risk';
  let summary =
    'Your Indian Diabetes Risk Score is below 30. Maintain balanced nutrition, daily physical activity, and routine annual screening.';
  if (score >= 60) {
    category = 'High Risk';
    summary =
      'An IDRS score of 60 or above indicates elevated risk for undiagnosed Type 2 diabetes or prediabetes. A fasting glucose and HbA1c test with our specialists is strongly recommended.';
  } else if (score >= 30) {
    category = 'Moderate Risk';
    summary =
      'An IDRS score between 30 and 50 indicates moderate metabolic risk. Preventive screening and structured lifestyle guidance can significantly lower long-term risk.';
  }

  return {
    score,
    category,
    summary,
    breakdown: { ageScore, waistScore, activityScore, familyScore },
  };
}

export interface BmiResult {
  bmi: number;
  asianCategory: 'Underweight' | 'Normal' | 'Overweight' | 'Obese';
  recommendation: string;
}

/**
 * Asia-Pacific / Indian BMI classification (WHO Asia-Pacific guidelines used at DMDSC).
 */
export function calculateBmi(weightKg: number, heightCm: number): BmiResult {
  if (weightKg <= 0 || heightCm <= 0) {
    return {
      bmi: 0,
      asianCategory: 'Normal',
      recommendation: 'Please enter valid positive weight and height values.',
    };
  }
  const heightM = heightCm / 100;
  const raw = weightKg / (heightM * heightM);
  const bmi = Math.round(raw * 10) / 10;

  let asianCategory: BmiResult['asianCategory'] = 'Normal';
  let recommendation =
    'Your BMI falls within the healthy Asian adult range (18.5–22.9 kg/m²). Continue regular physical activity and balanced meals.';

  if (bmi < 18.5) {
    asianCategory = 'Underweight';
    recommendation =
      'Your BMI is below 18.5 kg/m². Consult a clinical nutritionist to optimize lean body mass and nutrient adequacy.';
  } else if (bmi >= 25) {
    asianCategory = 'Obese';
    recommendation =
      'Under Asian clinical guidelines (≥ 25.0 kg/m²), structured medical weight management and metabolic screening are advised.';
  } else if (bmi >= 23) {
    asianCategory = 'Overweight';
    recommendation =
      'Under Asian clinical guidelines (23.0–24.9 kg/m²), early dietary moderation and regular aerobic plus resistance exercise help prevent insulin resistance.';
  }

  return { bmi, asianCategory, recommendation };
}

export interface AppointmentFormValues {
  patientName: string;
  phone: string;
  email: string;
  state: string;
  centre: string;
  department: string;
  doctorSlug: string;
  preferredDate: string;
  timeSlot: string;
  packageName?: string;
  notes?: string;
}

export type AppointmentValidationErrors = Partial<Record<keyof AppointmentFormValues, string>>;

export function validateAppointmentForm(values: AppointmentFormValues): AppointmentValidationErrors {
  const errors: AppointmentValidationErrors = {};
  if (!values.patientName.trim() || values.patientName.trim().length < 2) {
    errors.patientName = 'Please enter the patient’s full name.';
  }
  const digits = values.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = 'Please enter a valid 10-digit mobile number.';
  }
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.state.trim()) {
    errors.state = 'Please select a state.';
  }
  if (!values.centre.trim()) {
    errors.centre = 'Please select a centre.';
  }
  if (!values.preferredDate.trim()) {
    errors.preferredDate = 'Please choose a preferred appointment date.';
  }
  if (!values.timeSlot.trim()) {
    errors.timeSlot = 'Please select a preferred consultation slot.';
  }
  return errors;
}
