import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { MEDICAL_SPECIALTIES } from "../data/homeSections";
import { SafeImage } from "./SafeImage";
import { useRevealGroup } from "../animations/hooks";

export const MedicalSpecialtiesSection: React.FC = () => {
  const revealRef = useRevealGroup([]);

  return (
    <section
      id="medical-specialties"
      ref={revealRef}
      className="scroll-mt-24 bg-white py-16 sm:py-24 border-b border-[#E3E9F2]"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#123B8C] mb-2">
              Integrated Multispeciality Healthcare
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#15243B] tracking-tight">
              Comprehensive Diabetes Care under one roof
            </h2>
          </div>
          <div
            className="flex flex-col sm:flex-row sm:items-center gap-4"
            data-reveal
          >
            {/* <p className="text-sm text-[#66758A] max-w-md">
              Eight specialized clinical departments working alongside your
              diabetologist for early complication management and surgical care.
            </p> */}
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123B8C] hover:text-[#09265F] shrink-0"
            >
              <span>Meet Our Specialists</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MEDICAL_SPECIALTIES.map((specialty) => (
            <Link
              key={specialty.id}
              to={specialty.route}
              data-reveal
              className="group rounded-2xl overflow-hidden border border-[#E3E9F2] bg-[#FCFBF8] hover:bg-white hover:border-[#123B8C] transition-colors flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#EEF4FC]">
                <SafeImage
                  src={specialty.image}
                  alt={specialty.title}
                  objectPosition={specialty.objectPosition || "object-center"}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="h-0.5 w-8 bg-[#D6AD45] rounded-full" />
                    <span className="font-mono-num text-xs font-semibold text-[#66758A]">
                      {specialty.index}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#66758A] mb-1">
                    {specialty.focusLabel}
                  </p>
                  <h3 className="text-lg font-bold text-[#15243B] group-hover:text-[#123B8C] transition-colors">
                    {specialty.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#66758A] leading-relaxed line-clamp-3">
                    {specialty.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E3E9F2] flex items-center justify-between text-xs font-semibold text-[#123B8C]">
                  <span>Explore Specialty</span>
                  <ArrowRight
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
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
