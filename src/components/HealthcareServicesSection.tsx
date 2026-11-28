import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { HEALTHCARE_SERVICES } from "../data/homeSections";
import { SafeImage } from "./SafeImage";
import { useRevealGroup } from "../animations/hooks";

export const HealthcareServicesSection: React.FC = () => {
  const revealRef = useRevealGroup([]);

  return (
    <section
      id="healthcare-services"
      ref={revealRef}
      className="scroll-mt-24 bg-[#EEF4FC] py-16 sm:py-24 border-b border-[#E3E9F2]"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#123B8C] mb-2">
              Supportive &amp; Preventive Continuum
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#15243B] tracking-tight">
              Allied Healthcare Services &amp; Support
            </h2>
          </div>
          <div
            className="flex flex-col sm:flex-row sm:items-center gap-4"
            data-reveal
          >
            {/* <p className="text-sm text-[#66758A] max-w-md">
              Ten dedicated wellness, maternal, diagnostic, home care, and dispensing services structured around daily life with diabetes.
            </p> */}
            <Link
              to="/patient-care/eye-care"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123B8C] hover:text-[#09265F] shrink-0"
            >
              <span>All 22+ Clinical Departments</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Distinct horizontal card architecture visually separated from Medical Specialties */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {HEALTHCARE_SERVICES.map((service) => (
            <Link
              key={service.id}
              to={service.route}
              data-reveal
              className="group bg-white rounded-2xl border border-[#E3E9F2] hover:border-[#123B8C] transition-colors overflow-hidden flex flex-col sm:flex-row items-stretch"
            >
              <div className="sm:w-44 md:w-40 xl:w-48 aspect-[16/10] sm:aspect-auto bg-[#FCFBF8] overflow-hidden shrink-0">
                <SafeImage
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-semibold text-[#123B8C]">
                      {service.careMode}
                    </span>
                    <span className="font-mono-num text-xs font-semibold text-[#D6AD45]">
                      {service.index}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#15243B] group-hover:text-[#123B8C] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#66758A] leading-relaxed line-clamp-2">
                    {service.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#123B8C]">
                  <span>Explore Service</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
