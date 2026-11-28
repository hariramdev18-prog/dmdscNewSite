import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { PATIENT_SERVICES } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { useRevealGroup } from '../animations/hooks';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

interface PatientCarePageProps {
  explicitSlug?: string;
}

export const PatientCarePage: React.FC<PatientCarePageProps> = ({ explicitSlug }) => {
  const { slug: routeSlug } = useParams<{ slug: string }>();
  const targetSlug = explicitSlug || routeSlug || 'eye-care';
  const service =
    PATIENT_SERVICES.find((s) => s.slug === targetSlug) || PATIENT_SERVICES[0];

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const revealRef = useRevealGroup([service.slug]);

  return (
    <div ref={revealRef}>
      <SeoHead
        title={`${service.title} — Patient Care`}
        description={service.summary}
        path={service.route}
      />

      <PageHero
        kicker={service.category}
        title={service.title}
        subtitle={service.summary}
        breadcrumbs={[
          { label: 'Patient Care', path: '/patient-care/eye-care' },
          { label: service.title },
        ]}
        image={service.bannerImage || SITE_CONFIG.heroImages.diagnosticsLab}
        ctaLabel={`Book ${service.title} Consultation`}
        ctaPath="/book-appointment"
      />

      <section className="py-16 sm:py-20 bg-[#FCFBF8]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Department Content */}
          <div className="lg:col-span-8 space-y-10">
            {service.sections.map((sec, idx) => (
              <article
                key={idx}
                data-reveal
                className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E3E9F2] space-y-4"
              >
                {sec.title && (
                  <h2 className="text-2xl font-bold text-[#15243B]">{sec.title}</h2>
                )}
                {sec.image && (
                  <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#EEF4FC]">
                    <SafeImage
                      src={sec.image}
                      alt={sec.title || service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="space-y-3 text-sm sm:text-base text-[#15243B]/90 leading-relaxed whitespace-pre-line">
                  {sec.content}
                </div>
              </article>
            ))}

            {service.highlights.length > 0 && (
              <div data-reveal className="space-y-4">
                <h2 className="text-2xl font-bold text-[#15243B]">
                  Key Diagnostic & Treatment Capabilities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="bg-[#EEF4FC]/70 rounded-2xl p-5 border border-[#E3E9F2]"
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-5 h-5 text-[#123B8C] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          {h.title && (
                            <h3 className="text-base font-bold text-[#15243B]">{h.title}</h3>
                          )}
                          {h.description && (
                            <p className="text-xs sm:text-sm text-[#66758A] mt-1 leading-relaxed">
                              {h.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {service.faqs.length > 0 && (
              <div data-reveal className="space-y-3">
                <h2 className="text-2xl font-bold text-[#15243B]">
                  Frequently Asked Questions
                </h2>
                {service.faqs.map((fq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="bg-white rounded-xl border border-[#E3E9F2] overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-semibold text-[#15243B]"
                      >
                        <span>{fq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#123B8C] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-sm text-[#66758A] leading-relaxed border-t border-[#E3E9F2] pt-3">
                          {fq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Sidebar: Quick Directory & Booking CTA */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#09265F] text-white rounded-2xl p-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E8CD83]">
                Book Specialist Care
              </p>
              <h3 className="text-xl font-bold">Need an appointment for {service.title}?</h3>
              <p className="text-sm text-white/80">
                Available across our 52 centres or via Home Care & tele-consultation.
              </p>
              <Link
                to="/book-appointment"
                className="block w-full text-center py-3 rounded-xl bg-[#D6AD45] text-[#09265F] font-bold text-sm hover:bg-[#E8CD83] transition-colors"
              >
                Schedule Consultation
              </Link>
              <a
                href={SITE_CONFIG.helplineHref}
                className="block w-full text-center py-2.5 rounded-xl border border-white/25 text-xs font-semibold text-white hover:bg-white/10"
              >
                Call 24/7: {SITE_CONFIG.helpline}
              </a>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#E3E9F2]">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#123B8C] mb-4">
                All Patient Care Departments
              </h3>
              <ul className="space-y-1.5">
                {PATIENT_SERVICES.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={item.route}
                      className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                        item.slug === service.slug
                          ? 'bg-[#EEF4FC] text-[#123B8C] font-semibold'
                          : 'text-[#15243B] hover:bg-[#FCFBF8] hover:text-[#123B8C]'
                      }`}
                    >
                      <span>{item.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
