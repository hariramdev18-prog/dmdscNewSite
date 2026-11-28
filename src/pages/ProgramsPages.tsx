import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Building2, CheckCircle2, ExternalLink, Globe2, GraduationCap, HeartHandshake, Microscope } from 'lucide-react';
import { PROGRAMS_DATA } from '../data/programs';
import { SITE_CONFIG } from '../data/siteConfig';
import { useCounterAnimation, useRevealGroup } from '../animations/hooks';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

export const ResearchPage: React.FC = () => {
  const revealRef = useRevealGroup([]);
  const r = PROGRAMS_DATA.research;

  return (
    <div ref={revealRef}>
      <SeoHead
        title="Diabetes Research — Madras Diabetes Research Foundation (MDRF)"
        description="Madras Diabetes Research Foundation (MDRF) is Asia's largest stand-alone diabetes research centre advancing epidemiological, genetic, and clinical science."
        path="/research"
      />
      <PageHero
        kicker="Scientific Excellence"
        title="Madras Diabetes Research Foundation (MDRF)"
        subtitle={r.title}
        breadcrumbs={[{ label: 'Research' }]}
        image={r.banner || SITE_CONFIG.heroImages.researchCampus}
      />
      <section className="py-16 sm:py-20 bg-[#FCFBF8]">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div data-reveal className="lg:col-span-8 bg-white rounded-2xl p-7 sm:p-10 border border-[#E3E9F2] space-y-5">
            <div className="flex items-center gap-3">
              <Microscope className="w-6 h-6 text-[#123B8C]" aria-hidden="true" />
              <h2 className="text-2xl font-bold text-[#15243B]">Advancing Diabetes Research in India</h2>
            </div>
            <p className="text-sm sm:text-base text-[#15243B]/90 leading-relaxed whitespace-pre-line">
              {r.content}
            </p>
          </div>
          <aside data-reveal className="lg:col-span-4 space-y-6">
            <div className="bg-[#09265F] text-white rounded-2xl p-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E8CD83]">
                Global Research Footprint
              </p>
              <p className="text-3xl font-extrabold font-mono-num text-[#F7D978]">1,751+</p>
              <p className="text-sm text-white/85">
                Peer-reviewed scientific papers published with over 2,15,734 global citations.
              </p>
              <a
                href={r.externalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D6AD45] text-[#09265F] text-sm font-bold hover:bg-[#E8CD83] w-full justify-center"
              >
                <span>Visit MDRF Portal (mdrf.in)</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export const EducationPage: React.FC = () => {
  const revealRef = useRevealGroup([]);
  const e = PROGRAMS_DATA.education;

  return (
    <div ref={revealRef}>
      <SeoHead
        title="Education — Dr. Mohan's Diabetes Education Academy (DMDEA)"
        description="Dr. Mohan's Diabetes Education Academy trains doctors, nurses, and allied healthcare professionals across India in Diabetology."
        path="/education"
      />
      <PageHero
        kicker="Medical Education & Training"
        title={e.title}
        subtitle={e.missionContent}
        breadcrumbs={[{ label: 'Education' }]}
        image={e.banner}
        ctaLabel="Explore Diabetes Monitor Magazine"
        ctaPath="/our-magazine"
      />
      <section className="py-16 sm:py-20 bg-[#FCFBF8]">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 space-y-12">
          <div data-reveal className="bg-white rounded-2xl p-7 sm:p-10 border border-[#E3E9F2] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2.5 text-[#123B8C]">
                <GraduationCap className="w-6 h-6" aria-hidden="true" />
                <h2 className="text-2xl font-bold text-[#15243B]">About the Academy</h2>
              </div>
              <p className="text-sm sm:text-base text-[#15243B]/90 leading-relaxed">{e.aboutContent}</p>
              <p className="text-sm text-[#66758A] leading-relaxed whitespace-pre-line">{e.belowImageContent}</p>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#EEF4FC]">
                <SafeImage src={e.aboutImage} alt="Dr. Mohan's Diabetes Education Academy" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          <div data-reveal className="bg-[#EEF4FC] rounded-2xl p-8 border border-[#E3E9F2]">
            <h2 className="text-2xl font-bold text-[#15243B] mb-5">Objectives of DMDEA</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {e.objectives.map((obj, idx) => (
                <div key={idx} className="bg-white rounded-xl p-6 border border-[#E3E9F2]">
                  <span className="font-mono-num text-sm font-bold text-[#D6AD45] block mb-2">0{idx + 1}</span>
                  <p className="text-sm text-[#15243B] leading-relaxed">{obj}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export const MagazinePage: React.FC = () => {
  const m = PROGRAMS_DATA.magazine;
  return (
    <div>
      <SeoHead
        title="Diabetes Monitor Magazine"
        description="Read Diabetes Monitor—patient and clinician educational publications from Dr. Mohan's Diabetes Specialities Centre."
        path="/our-magazine"
      />
      <PageHero
        kicker="Publications"
        title={m.title}
        subtitle="Educational periodicals and lifestyle guides authored by Dr. Mohan's multidisciplinary faculty."
        breadcrumbs={[{ label: 'Education', path: '/education' }, { label: 'Diabetes Monitor' }]}
        image={m.banner}
      />
      <section className="py-16 bg-[#FCFBF8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {m.issues.map((yr) => (
            <div key={yr.year} className="bg-white rounded-2xl p-6 border border-[#E3E9F2] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#E3E9F2]">
                <span className="text-xl font-bold font-mono-num text-[#123B8C]">{yr.year}</span>
                <BookOpen className="w-5 h-5 text-[#D6AD45]" aria-hidden="true" />
              </div>
              <ul className="space-y-2">
                {yr.link.map((item, idx) => (
                  <li key={idx}>
                    <Link to="/blog" className="text-sm font-medium text-[#15243B] hover:text-[#123B8C] flex items-center justify-between">
                      <span>{item.link.title}</span>
                      <span className="text-xs text-[#123B8C]">Read →</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export const CharityPage: React.FC = () => {
  const c = PROGRAMS_DATA.charity;
  const statsRef = useCounterAnimation([]);
  const revealRef = useRevealGroup([]);

  return (
    <div>
      <SeoHead
        title="Charity — DIRECT Charitable Trust"
        description="DIRECT provides free insulin, medicines, eye surgeries, and comprehensive diabetes care for over 20,000 underserved patients."
        path="/charity"
      />
      <PageHero
        kicker="Saving Lives Through Charity"
        title="DIRECT Charitable Trust"
        subtitle="Free insulin, medicines, eye surgeries, foot care, and lifelong support for underprivileged families with diabetes."
        breadcrumbs={[{ label: 'Charity' }]}
        image={c.banner}
      />

      <section ref={statsRef} className="py-14 bg-[#FAF5E9] border-b border-[#E8CD83]/40">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {c.stats.map((st) => (
            <div key={st.description} className="bg-white rounded-2xl p-6 border border-[#E3E9F2]">
              <div data-gold-line className="h-0.5 w-12 bg-[#D6AD45] mb-4" />
              <p className="text-2xl sm:text-3xl font-extrabold font-mono-num text-[#09265F]">
                {st.title.trim()}
              </p>
              <p className="text-xs sm:text-sm text-[#66758A] mt-1">{st.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section ref={revealRef} className="py-16 sm:py-20 bg-[#FCFBF8]">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 space-y-14">
          <div data-reveal className="bg-white rounded-2xl p-7 sm:p-10 border border-[#E3E9F2] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2.5 text-[#123B8C]">
                <HeartHandshake className="w-6 h-6" aria-hidden="true" />
                <h2 className="text-2xl font-bold text-[#15243B]">{c.title}</h2>
              </div>
              <p className="text-sm sm:text-base text-[#15243B]/90 leading-relaxed whitespace-pre-line">{c.content}</p>
              <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-[#09265F]">
                {c.belowImageContent.split('\n').slice(1).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D6AD45] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#EEF4FC]">
                <SafeImage src={c.image} alt="DIRECT Charitable Trust" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          <div data-reveal className="bg-[#09265F] text-white rounded-2xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E8CD83]">
                Type 1 Diabetes Community
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold">{c.friendsForever.title}</h2>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                {c.friendsForever.description}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[16/10] rounded-xl overflow-hidden border border-white/20">
                <SafeImage src={c.friendsForever.image} alt="Friends Forever Type 1 Support Group" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {c.stories.map((story) => (
              <div key={story.title} data-reveal className="bg-white rounded-2xl p-6 border border-[#E3E9F2]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D6AD45] mb-1">
                  {story.textOnImageVideo}
                </p>
                <h3 className="text-xl font-bold text-[#15243B]">{story.title}</h3>
                <p className="text-sm text-[#66758A] mt-2 leading-relaxed">{story.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export const InternationalPatientsPage: React.FC = () => {
  const intl = PROGRAMS_DATA.internationalPatients;
  return (
    <div>
      <SeoHead
        title="International Patients"
        description="World-class affordable diabetes care and comprehensive multi-specialty evaluations for international patients."
        path="/international-patients"
      />
      <PageHero
        kicker="Global Patient Care"
        title="International Patients"
        subtitle={intl.content}
        breadcrumbs={[{ label: 'International Patients' }]}
        ctaLabel="Schedule International Visit"
        ctaPath="/book-appointment"
      />
      <section className="py-16 bg-[#FCFBF8]">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 space-y-12">
          {intl.services.map((sec, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-7 sm:p-10 border border-[#E3E9F2] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <Globe2 className="w-6 h-6 text-[#123B8C]" aria-hidden="true" />
                <h2 className="text-2xl font-bold text-[#15243B]">{sec.title}</h2>
                <p className="text-sm sm:text-base text-[#15243B]/90 leading-relaxed whitespace-pre-line">{sec.content}</p>
              </div>
              {sec.image && (
                <div className="lg:col-span-5 aspect-[4/3] rounded-xl overflow-hidden bg-[#EEF4FC]">
                  <SafeImage src={sec.image} alt={sec.title} className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          ))}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {intl.highlights.map((h) => (
              <div key={h.title} className="bg-white rounded-2xl p-6 border border-[#E3E9F2] flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#EEF4FC] shrink-0">
                  <SafeImage src={h.image} alt={h.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-base font-bold text-[#15243B]">{h.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export const CorporateInsurancePage: React.FC = () => {
  const corp = PROGRAMS_DATA.corporateInsurance;
  return (
    <div>
      <SeoHead
        title="Corporate & Insurance Services"
        description="Cashless admission TPA partnerships and preventive corporate wellness programs at Dr. Mohan's Diabetes Specialities Centre."
        path="/corporate-insurance-services"
      />
      <PageHero
        kicker="Employer & TPA Partnerships"
        title="Corporate & Insurance Services"
        subtitle="Cashless inpatient privileges and structured workplace diabetes prevention workshops."
        breadcrumbs={[{ label: 'Corporate & Insurance' }]}
        image={corp.banner}
      />
      <section className="py-16 bg-[#FCFBF8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
          {corp.services.map((sec, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-7 sm:p-10 border border-[#E3E9F2] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <Building2 className="w-6 h-6 text-[#123B8C]" aria-hidden="true" />
                <h2 className="text-2xl font-bold text-[#15243B]">{sec.title}</h2>
                <p className="text-sm sm:text-base text-[#15243B]/90 leading-relaxed whitespace-pre-line">{sec.content}</p>
              </div>
              {sec.image && (
                <div className="lg:col-span-5 aspect-[4/3] rounded-xl overflow-hidden bg-[#EEF4FC]">
                  <SafeImage src={sec.image} alt={sec.title} className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          ))}

          <div className="bg-[#EEF4FC] rounded-2xl p-8 border border-[#E3E9F2] space-y-4">
            <h2 className="text-2xl font-bold text-[#15243B]">{corp.insuranceTitle}</h2>
            <p className="text-sm sm:text-base text-[#15243B]/90 leading-relaxed">{corp.insuranceContent}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-3">
              {corp.keyBenefits.map((b) => (
                <div key={b.title} className="bg-white rounded-xl p-5 border border-[#E3E9F2] flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#EEF4FC] shrink-0">
                    <SafeImage src={b.image} alt={b.title} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="text-sm font-bold text-[#123B8C]">{b.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
