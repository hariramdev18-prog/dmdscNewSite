import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Cpu, Dna, ShieldCheck } from 'lucide-react';
import { ENDOCRINOLOGY_CAPABILITIES } from '../data/homeSections';
import { SITE_CONFIG } from '../data/siteConfig';
import { SafeImage } from './SafeImage';
import { useRevealGroup } from '../animations/hooks';

const CAPABILITY_ICONS = [Dna, Cpu, ShieldCheck, Award] as const;

export const EndocrinologyCentreSection: React.FC = () => {
  const revealRef = useRevealGroup([]);

  return (
    <section
      id="endocrinology-centre"
      ref={revealRef}
      className="scroll-mt-24 royal-deep-bg text-white py-16 sm:py-24 relative overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-6">
            <div data-reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8CD83] mb-2.5">
                Endocrinology Centre &amp; Specialised Diabetes Technology
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                Nationally Recognised Centre for{' '}
                <span className="text-[#F7D978]">Endocrinology &amp; Diabetology</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/85 leading-relaxed">
                Awarded the Best Single Speciality Hospital in India for Endocrinology and Diabetology at the India Health Care Awards, Dr. Mohan&apos;s Endocrinology Centre bridges complex hormonal diagnostics with Asia&apos;s most comprehensive diabetes technology programs.
              </p>
            </div>

            {/* 4 Endocrinology & Technology Capabilities */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {ENDOCRINOLOGY_CAPABILITIES.map((cap, idx) => {
                const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
                return (
                  <Link
                    key={cap.id}
                    to={cap.route}
                    data-reveal
                    className="group rounded-2xl bg-white/6 border border-white/15 p-5 hover:bg-white/10 hover:border-[#E8CD83]/60 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="w-9 h-9 rounded-xl bg-[#D6AD45]/15 border border-[#D6AD45]/35 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-[#F7D978]" aria-hidden="true" />
                        </span>
                        <span className="font-mono-num text-xs font-semibold text-[#E8CD83]">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-white group-hover:text-[#F7D978] transition-colors">
                        {cap.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-white/75 leading-relaxed">
                        {cap.detail}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E8CD83]">
                      <span>Explore Program</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </span>
                  </Link>
                );
              })}
            </div>

            <div data-reveal className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/precision-diabetes"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D6AD45] text-[#09265F] text-sm font-bold hover:bg-[#E8CD83] transition-colors"
              >
                <span>Explore Endocrinology &amp; Precision Care</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/patient-care/insulin-management"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                <span>Insulin Pump &amp; AGP Clinic</span>
              </Link>
            </div>
          </div>

          {/* Right Clinical Photography + Specialist Highlight */}
          <div className="lg:col-span-6 space-y-5" data-reveal>
            <div className="rounded-2xl overflow-hidden border border-white/20 bg-[#081C56] shadow-2xl">
              <div className="aspect-[16/10] overflow-hidden">
                <SafeImage
                  src={SITE_CONFIG.heroImages.diagnosticsLab}
                  alt="Endocrinology Centre and NABL Accredited Diabetes Diagnostics"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-7 bg-[#081C56] border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E8CD83]">
                    Verified Clinical Leadership
                  </p>
                  <p className="text-base font-bold text-white mt-1">
                    Padma Shri Dr. V. Mohan &amp; Multidisciplinary Endocrinology Team
                  </p>
                  <p className="text-xs text-white/75 mt-1.5 leading-relaxed">
                    Including Royal Colleges of Physicians (UK) Specialty Certification in Endocrinology &amp; Diabetes.
                  </p>
                </div>
                <div className="flex flex-col justify-between border-t sm:border-t-0 sm:border-l border-white/15 pt-4 sm:pt-0 sm:pl-6">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E8CD83]">
                      National Honour
                    </p>
                    <p className="text-sm font-semibold text-white mt-1">
                      Best Single Speciality Hospital — Endocrinology &amp; Diabetology
                    </p>
                  </div>
                  <Link
                    to="/awards-recognition"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F7D978] hover:underline"
                  >
                    <span>View Verified Awards</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
