import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronDown, Clock, ExternalLink, Home, ShieldCheck } from 'lucide-react';
import { PROGRAMS_DATA } from '../data/programs';
import { SITE_CONFIG } from '../data/siteConfig';
import { useRevealGroup } from '../animations/hooks';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';

export const HealthPackagesPage: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>(PROGRAMS_DATA.healthPackages[3].id);
  const revealRef = useRevealGroup([]);

  return (
    <div ref={revealRef}>
      <SeoHead
        title="Preventive Health Packages (52–73 Tests)"
        description="Explore Dr. Mohan's NABL-accredited health checkups including Metabolic Health Package, Wellness Package, Complete Health Checkup, and Diabetes Profiles."
        path="/health-package"
      />
      <PageHero
        kicker="NABL-Accredited Diagnostics"
        title="Comprehensive Diabetes & Metabolic Health Packages"
        subtitle="Temperature-controlled home sample collection and rapid laboratory turnaround across India."
        breadcrumbs={[{ label: 'Health Packages' }]}
        image={SITE_CONFIG.heroImages.diagnosticsLab}
      />

      <section className="py-16 sm:py-20 bg-[#FCFBF8]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {PROGRAMS_DATA.healthPackages.map((pkg) => {
              const isOpen = expandedId === pkg.id;
              return (
                <div
                  id={pkg.id}
                  key={pkg.id}
                  data-reveal
                  className="bg-white rounded-2xl border border-[#E3E9F2] p-6 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#D6AD45]">
                        {pkg.tag}
                      </span>
                      <span className="text-sm font-mono-num font-bold text-[#123B8C]">
                        {pkg.testsCount} Parameters
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-[#15243B]">{pkg.name}</h2>
                    <p className="text-sm text-[#66758A] mt-2 leading-relaxed">{pkg.summary}</p>

                    <div className="mt-4 flex flex-wrap gap-4 text-xs text-[#15243B]">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[#123B8C]" aria-hidden="true" />
                        <span>{pkg.fasting}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Home className="w-4 h-4 text-[#123B8C]" aria-hidden="true" />
                        <span>Home Sample Collection Available</span>
                      </span>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#E3E9F2]">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setExpandedId(isOpen ? '' : pkg.id)}
                        className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#123B8C]"
                      >
                        <span>{isOpen ? 'Hide Test Parameters' : 'View Full Parameter Breakdown'}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FCFBF8] p-4 rounded-xl border border-[#E3E9F2]">
                          {pkg.categories.map((cat) => (
                            <div key={cat.group}>
                              <h3 className="text-xs font-bold text-[#09265F] uppercase tracking-wider mb-1.5">
                                {cat.group}
                              </h3>
                              <ul className="space-y-1">
                                {cat.tests.map((testName) => (
                                  <li key={testName} className="flex items-start gap-1.5 text-xs text-[#66758A]">
                                    <CheckCircle2
                                      className="w-3.5 h-3.5 text-[#D6AD45] shrink-0 mt-0.5"
                                      aria-hidden="true"
                                    />
                                    <span>{testName}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E3E9F2] flex flex-wrap items-center gap-3">
                    <Link
                      to={`/book-appointment?package=${encodeURIComponent(`${pkg.name} (${pkg.testsCount} Tests)`)}`}
                      className="flex-1 text-center px-5 py-3 rounded-xl bg-[#123B8C] text-white text-sm font-semibold hover:bg-[#09265F] transition-colors"
                    >
                      Book Package Appointment
                    </Link>
                    <a
                      href={pkg.bookingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-[#E3E9F2] text-xs font-semibold text-[#15243B] hover:border-[#123B8C]"
                    >
                      <span>Lab Portal</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-[#EEF4FC] rounded-2xl p-8 border border-[#E3E9F2] grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Select Address & Time', desc: 'Book online or via +91 9677188888 for home or centre visit.' },
              { step: '02', title: 'Fasting Preparation', desc: '10–12 hours overnight fasting before blood draw.' },
              { step: '03', title: 'Temperature-Controlled Draw', desc: 'Trained phlebotomists collect barcoded samples safely.' },
              { step: '04', title: 'Specialist Review', desc: 'Receive digital NABL lab reports and doctor consultation.' },
            ].map((s) => (
              <div key={s.step} className="bg-white rounded-xl p-5 border border-[#E3E9F2]">
                <span className="font-mono-num text-sm font-bold text-[#D6AD45]">{s.step}</span>
                <h3 className="text-base font-bold text-[#15243B] mt-1">{s.title}</h3>
                <p className="text-xs text-[#66758A] mt-1.5 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs text-[#66758A]">
            <ShieldCheck className="w-4 h-4 text-[#123B8C]" aria-hidden="true" />
            <span>Terms & Conditions apply. All laboratory diagnostics adhere to NABL & ISO 9001:2015 standards.</span>
          </div>
        </div>
      </section>
    </div>
  );
};
