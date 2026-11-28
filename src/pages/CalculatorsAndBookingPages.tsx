import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Activity, Calculator, Mail, MapPin, Phone, Scale, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  type ActivityLevel,
  type FamilyHistory,
  type Gender,
  calculateBmi,
  calculateIdrsScore,
} from '../utils/calculators';
import { PageHero } from '../components/PageHero';
import { AppointmentForm } from '../components/AppointmentForm';
import { SeoHead } from '../components/SeoHead';

export const IdrsCalculatorPage: React.FC = () => {
  const [age, setAge] = useState(40);
  const [gender, setGender] = useState<Gender>('male');
  const [waistUnit, setWaistUnit] = useState<'cm' | 'in'>('cm');
  const [waistVal, setWaistVal] = useState(92);
  const [activity, setActivity] = useState<ActivityLevel>('mild');
  const [familyHistory, setFamilyHistory] = useState<FamilyHistory>('one_parent');

  const waistCm = waistUnit === 'cm' ? waistVal : Math.round(waistVal * 2.54);

  const result = useMemo(
    () =>
      calculateIdrsScore({
        age,
        gender,
        waistCm,
        activity,
        familyHistory,
      }),
    [age, gender, waistCm, activity, familyHistory]
  );

  const badgeStyles =
    result.category === 'High Risk'
      ? 'bg-red-50 text-red-800 border-red-200'
      : result.category === 'Moderate Risk'
      ? 'bg-[#FAF5E9] text-[#09265F] border-[#D6AD45]'
      : 'bg-emerald-50 text-emerald-800 border-emerald-200';

  return (
    <div>
      <SeoHead
        title="Indian Diabetes Risk Score (IDRS) Calculator"
        description="Calculate your Indian Diabetes Risk Score (IDRS) validated by Dr. Mohan's and MDRF in 60 seconds."
        path="/idrs-calculator"
      />
      <PageHero
        kicker="MDRF Validated Screening Tool"
        title="Indian Diabetes Risk Score (IDRS) Calculator"
        subtitle="Developed by Dr. Mohan's & Madras Diabetes Research Foundation to assess Type 2 diabetes risk using four simple parameters."
        breadcrumbs={[{ label: 'IDRS Calculator' }]}
      />

      <section className="py-16 bg-[#FCFBF8]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-[#E3E9F2] space-y-6">
            <h2 className="text-xl font-bold text-[#15243B]">Health Assessment Parameters</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="idrs-age" className="block text-xs font-semibold text-[#15243B] mb-1.5">
                  Age (Years): <span className="font-mono-num text-[#123B8C]">{age}</span>
                </label>
                <input
                  id="idrs-age"
                  type="range"
                  min={18}
                  max={85}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full accent-[#123B8C]"
                />
                <div className="flex justify-between text-[11px] text-[#66758A] font-mono-num">
                  <span>&lt;35 yrs (0)</span>
                  <span>35–49 (20)</span>
                  <span>50+ (30)</span>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#15243B] mb-1.5">Biological Sex</span>
                <div className="grid grid-cols-2 gap-2">
                  {(['male', 'female'] as Gender[]).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGender(g)}
                      className={`py-2.5 rounded-xl text-xs font-semibold capitalize border transition-colors ${
                        gender === g
                          ? 'bg-[#123B8C] text-white border-[#123B8C]'
                          : 'bg-[#FCFBF8] text-[#15243B] border-[#E3E9F2]'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="idrs-waist" className="text-xs font-semibold text-[#15243B]">
                  Waist Circumference ({waistUnit === 'cm' ? `${waistVal} cm` : `${waistVal} in · ~${waistCm} cm`})
                </label>
                <div className="flex gap-1 bg-[#EEF4FC] p-0.5 rounded-lg text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      if (waistUnit !== 'cm') {
                        setWaistVal(Math.round(waistVal * 2.54));
                        setWaistUnit('cm');
                      }
                    }}
                    className={`px-2.5 py-1 rounded-md font-semibold ${
                      waistUnit === 'cm' ? 'bg-white text-[#123B8C]' : 'text-[#66758A]'
                    }`}
                  >
                    cm
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (waistUnit !== 'in') {
                        setWaistVal(Math.round(waistVal / 2.54));
                        setWaistUnit('in');
                      }
                    }}
                    className={`px-2.5 py-1 rounded-md font-semibold ${
                      waistUnit === 'in' ? 'bg-white text-[#123B8C]' : 'text-[#66758A]'
                    }`}
                  >
                    inches
                  </button>
                </div>
              </div>
              <input
                id="idrs-waist"
                type="number"
                min={waistUnit === 'cm' ? 50 : 20}
                max={waistUnit === 'cm' ? 160 : 65}
                value={waistVal}
                onChange={(e) => setWaistVal(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3E9F2] text-sm bg-[#FCFBF8] font-mono-num"
              />
            </div>

            <div>
              <label htmlFor="idrs-activity" className="block text-xs font-semibold text-[#15243B] mb-1.5">
                Physical Activity Level
              </label>
              <select
                id="idrs-activity"
                value={activity}
                onChange={(e) => setActivity(e.target.value as ActivityLevel)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3E9F2] text-sm bg-[#FCFBF8]"
              >
                <option value="vigorous">Vigorous exercise or strenuous work at home / work (0 pts)</option>
                <option value="moderate">Moderate exercise or moderate physical activity (10 pts)</option>
                <option value="mild">Mild exercise or mild physical activity (20 pts)</option>
                <option value="sedentary">No exercise and sedentary activities (30 pts)</option>
              </select>
            </div>

            <div>
              <label htmlFor="idrs-family" className="block text-xs font-semibold text-[#15243B] mb-1.5">
                Family History of Diabetes
              </label>
              <select
                id="idrs-family"
                value={familyHistory}
                onChange={(e) => setFamilyHistory(e.target.value as FamilyHistory)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3E9F2] text-sm bg-[#FCFBF8]"
              >
                <option value="none">No family history (0 pts)</option>
                <option value="one_parent">Either parent has diabetes (10 pts)</option>
                <option value="both_parents">Both parents have diabetes (20 pts)</option>
              </select>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-[#E3E9F2] space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#123B8C]">
                <Activity className="w-4 h-4" aria-hidden="true" />
                <span>Your IDRS Result</span>
              </div>
              <span className={`px-3 py-1 rounded-lg border text-xs font-bold ${badgeStyles}`}>
                {result.category}
              </span>
            </div>

            <div className="p-6 rounded-2xl bg-[#09265F] text-white text-center">
              <p className="text-xs uppercase tracking-widest text-[#E8CD83]">Total Score (0–100)</p>
              <p data-testid="idrs-score" className="text-5xl font-extrabold font-mono-num text-[#F7D978] mt-1">
                {result.score}
              </p>
            </div>

            <p className="text-sm text-[#15243B] leading-relaxed">{result.summary}</p>

            <dl className="grid grid-cols-2 gap-3 text-xs bg-[#FCFBF8] p-4 rounded-xl border border-[#E3E9F2]">
              <div>
                <dt className="text-[#66758A]">Age Component</dt>
                <dd className="font-mono-num font-bold text-[#15243B]">{result.breakdown.ageScore} / 30</dd>
              </div>
              <div>
                <dt className="text-[#66758A]">Waist Component</dt>
                <dd className="font-mono-num font-bold text-[#15243B]">{result.breakdown.waistScore} / 20</dd>
              </div>
              <div>
                <dt className="text-[#66758A]">Activity Component</dt>
                <dd className="font-mono-num font-bold text-[#15243B]">{result.breakdown.activityScore} / 30</dd>
              </div>
              <div>
                <dt className="text-[#66758A]">Family History</dt>
                <dd className="font-mono-num font-bold text-[#15243B]">{result.breakdown.familyScore} / 20</dd>
              </div>
            </dl>

            <div className="space-y-2.5">
              <Link
                to="/book-appointment"
                className="block w-full text-center py-3 rounded-xl bg-[#123B8C] text-white text-sm font-semibold hover:bg-[#09265F]"
              >
                Book Preventive Screening
              </Link>
              <Link
                to="/health-package"
                className="block w-full text-center py-2.5 rounded-xl border border-[#E3E9F2] text-xs font-semibold text-[#15243B] hover:border-[#123B8C]"
              >
                Explore Health Packages (52–73 Tests)
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export const BmiCalculatorPage: React.FC = () => {
  const [weight, setWeight] = useState(68);
  const [height, setHeight] = useState(170);

  const res = useMemo(() => calculateBmi(weight, height), [weight, height]);

  return (
    <div>
      <SeoHead
        title="BMI Calculator (Asian Guidelines)"
        description="Calculate your Body Mass Index (BMI) using WHO Asia-Pacific clinical thresholds used at Dr. Mohan's Diabetes Specialities Centre."
        path="/bmi-calculator"
      />
      <PageHero
        kicker="Metabolic Screening Tool"
        title="Body Mass Index (BMI) Calculator"
        subtitle="Calibrated to Asian clinical guidelines for early obesity and insulin resistance screening."
        breadcrumbs={[{ label: 'BMI Calculator' }]}
      />
      <section className="py-16 bg-[#FCFBF8]">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-7 border border-[#E3E9F2] space-y-5">
            <div className="flex items-center gap-2 text-[#123B8C] font-bold">
              <Scale className="w-5 h-5" aria-hidden="true" />
              <h2>Enter Your Measurements</h2>
            </div>
            <div>
              <label htmlFor="bmi-weight" className="block text-xs font-semibold text-[#15243B] mb-1.5">
                Weight (kg)
              </label>
              <input
                id="bmi-weight"
                type="number"
                min={20}
                max={250}
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3E9F2] text-sm font-mono-num"
              />
            </div>
            <div>
              <label htmlFor="bmi-height" className="block text-xs font-semibold text-[#15243B] mb-1.5">
                Height (cm)
              </label>
              <input
                id="bmi-height"
                type="number"
                min={90}
                max={230}
                value={height}
                onChange={(e) => setHeight(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3E9F2] text-sm font-mono-num"
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-7 border border-[#E3E9F2] space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#123B8C] inline-flex items-center gap-1.5">
                <Calculator className="w-4 h-4" aria-hidden="true" /> Asian BMI Category
              </span>
              <span className="px-3 py-1 rounded-lg bg-[#FAF5E9] border border-[#D6AD45] text-xs font-bold text-[#09265F]">
                {res.asianCategory}
              </span>
            </div>
            <p data-testid="bmi-value" className="text-4xl font-extrabold font-mono-num text-[#09265F]">
              {res.bmi} <span className="text-base font-normal text-[#66758A]">kg/m²</span>
            </p>
            <p className="text-sm text-[#66758A] leading-relaxed">{res.recommendation}</p>
            <Link
              to="/patient-care/diabetes-obesity-centre"
              className="inline-block px-5 py-2.5 rounded-xl bg-[#123B8C] text-white text-xs font-semibold hover:bg-[#09265F]"
            >
              Explore Diabetes Obesity Centre →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export const BookAppointmentPage: React.FC = () => {
  const [params] = useSearchParams();
  return (
    <div>
      <SeoHead
        title="Book an Appointment"
        description="Schedule a diabetes consultation, retinal screening, foot care review, or laboratory package across Dr. Mohan's 52 centres."
        path="/book-appointment"
      />
      <PageHero
        kicker="Patient Scheduling"
        title="Book an Appointment"
        subtitle="Select your preferred state, centre, department, or specialist for fast outpatient or home-care scheduling."
        breadcrumbs={[{ label: 'Book Appointment' }]}
      />
      <section className="py-16 bg-[#FCFBF8]">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6">
          <AppointmentForm
            defaultDoctorSlug={params.get('doctor') || ''}
            defaultState={params.get('state') || 'Tamil Nadu'}
            defaultCentre={params.get('centre') || 'Diabetes Centre in Gopalapuram'}
            defaultPackage={params.get('package') || ''}
          />
        </div>
      </section>
    </div>
  );
};

export const ContactPage: React.FC = () => (
  <div>
    <SeoHead
      title="Contact Us"
      description="Reach Dr. Mohan's Diabetes Specialities Centre Head Office in Gopalapuram, Chennai or call our 24/7 Helpline +91 9677188888."
      path="/contact-us"
    />
    <PageHero
      kicker="24/7 Patient Assistance"
      title="Contact Us"
      subtitle="Dedicated appointment coordination, home-care scheduling, and clinical enquiry desk."
      breadcrumbs={[{ label: 'Contact Us' }]}
      image="https://drmohans.com/static/56e244d5aa6e9ac267e21cbd2665082b/377d9/doctor-working-hospital-healthcare-medical-service.webp"
    />
    <section className="py-16 bg-[#FCFBF8]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl p-6 border border-[#E3E9F2] space-y-4">
            <h2 className="text-xl font-bold text-[#15243B]">Head Office — Gopalapuram</h2>
            <p className="flex items-start gap-2.5 text-sm text-[#66758A]">
              <MapPin className="w-4 h-4 text-[#123B8C] shrink-0 mt-1" aria-hidden="true" />
              <span>{SITE_CONFIG.headOfficeAddress}</span>
            </p>
            <p className="flex items-center gap-2.5 text-sm font-mono-num font-semibold text-[#15243B]">
              <Phone className="w-4 h-4 text-[#123B8C]" aria-hidden="true" />
              <a href={SITE_CONFIG.helplineHref}>{SITE_CONFIG.helpline} (24/7)</a>
            </p>
            <p className="flex items-center gap-2.5 text-sm text-[#15243B]">
              <Mail className="w-4 h-4 text-[#123B8C]" aria-hidden="true" />
              <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
            </p>
          </div>

          <div className="bg-[#09265F] text-white rounded-2xl p-6 space-y-3">
            <h3 className="text-lg font-bold text-[#F7D978]">WhatsApp & Mobile Apps</h3>
            <p className="text-sm text-white/80">
              Connect instantly on WhatsApp or download the Dr. Mohan&apos;s Health App to view lab reports and appointments.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-lg bg-[#D6AD45] text-[#09265F] text-xs font-bold"
              >
                WhatsApp Us (24/7)
              </a>
              <a
                href={SITE_CONFIG.appLinks.playStore}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-lg border border-white/25 text-xs font-semibold"
              >
                Google Play
              </a>
              <a
                href={SITE_CONFIG.appLinks.appStore}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-lg border border-white/25 text-xs font-semibold"
              >
                App Store
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <AppointmentForm />
        </div>
      </div>
    </section>
  </div>
);

export const CareersPage: React.FC = () => (
  <div>
    <SeoHead
      title="Careers"
      description="Join Dr. Mohan's Diabetes Specialities Centre—clinical, nursing, nutrition, laboratory, and research careers across India."
      path="/careers"
    />
    <PageHero
      kicker="Join Our Mission"
      title="Careers at Dr. Mohan's"
      subtitle="Build a purposeful career in clinical diabetology, ophthalmology, podiatry, clinical nutrition, nursing, laboratory sciences, and diabetes research."
      breadcrumbs={[{ label: 'Careers' }]}
      image="https://drmohans.com/static/593ca645631a87a6cf6b590f872b0a70/e6064/careers-scaled.webp"
    />
    <section className="py-16 bg-[#FCFBF8]">
      <div className="max-w-[980px] mx-auto px-4 sm:px-6 bg-white rounded-2xl p-8 border border-[#E3E9F2] space-y-5">
        <h2 className="text-2xl font-bold text-[#15243B]">Open Disciplines Across Our 52 Centres</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          {[
            'Consultant Diabetologists & Endocrinologists',
            'Retina Specialists & Optometrists',
            'Registered Clinical Dietitians',
            'Diabetes Educators & Staff Nurses',
            'NABL Lab Technologists & Phlebotomists',
            'Clinical Research Coordinators (MDRF)',
          ].map((role) => (
            <div key={role} className="p-4 rounded-xl bg-[#FCFBF8] border border-[#E3E9F2] font-medium text-[#15243B]">
              {role}
            </div>
          ))}
        </div>
        <p className="text-sm text-[#66758A]">
          Send your curriculum vitae to <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#123B8C] font-semibold underline">{SITE_CONFIG.email}</a> or contact our Head Office on {SITE_CONFIG.helpline}.
        </p>
      </div>
    </section>
  </div>
);

export const LegalPage: React.FC<{ title: string; path: string }> = ({ title, path }) => (
  <div>
    <SeoHead title={title} description={`${title} for Dr. Mohan's Diabetes Specialities Centre.`} path={path} />
    <PageHero
      kicker="Institutional Governance"
      title={title}
      breadcrumbs={[{ label: title }]}
    />
    <section className="py-16 bg-[#FCFBF8]">
      <div className="max-w-[880px] mx-auto px-4 sm:px-6 bg-white rounded-2xl p-8 border border-[#E3E9F2] space-y-4 text-sm text-[#15243B]/90 leading-relaxed">
        <div className="flex items-center gap-2 text-[#123B8C] font-bold">
          <ShieldCheck className="w-5 h-5" aria-hidden="true" />
          <h2>{title}</h2>
        </div>
        <p>
          Dr. Mohan&apos;s Diabetes Specialities Centre Pvt. Ltd. adheres strictly to ISO 9001:2015, NABH patient privacy standards, and applicable Indian healthcare regulations. Patient medical records, diagnostic lab values, and appointment details are encrypted and used exclusively for clinical continuity.
        </p>
        <p>
          For questions regarding {title.toLowerCase()}, refund requests, or medical records access, please reach our Gopalapuram Head Office at{' '}
          <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#123B8C] underline">{SITE_CONFIG.email}</a> or{' '}
          <span className="font-mono-num font-semibold">{SITE_CONFIG.helpline}</span>.
        </p>
      </div>
    </section>
  </div>
);
