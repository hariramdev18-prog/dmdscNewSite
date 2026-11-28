import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  Apple,
  ArrowRight,
  CheckCircle2,
  Droplets,
  Eye,
  Footprints,
  HeartPulse,
  Microscope,
  Pill,
} from 'lucide-react';
import { DIABETES_360_NODES, type Diabetes360Node } from '../data/homeSections';
import { useRevealGroup } from '../animations/hooks';

function renderNodeIcon(iconName: Diabetes360Node['iconName'], isActive: boolean) {
  const cls = `w-5 h-5 ${isActive ? 'text-[#09265F]' : 'text-[#123B8C]'}`;
  switch (iconName) {
    case 'HeartPulse':
      return <HeartPulse className={cls} aria-hidden="true" />;
    case 'Droplets':
      return <Droplets className={cls} aria-hidden="true" />;
    case 'Activity':
      return <Activity className={cls} aria-hidden="true" />;
    case 'Footprints':
      return <Footprints className={cls} aria-hidden="true" />;
    case 'Eye':
      return <Eye className={cls} aria-hidden="true" />;
    case 'Apple':
      return <Apple className={cls} aria-hidden="true" />;
    case 'Microscope':
      return <Microscope className={cls} aria-hidden="true" />;
    case 'Pill':
      return <Pill className={cls} aria-hidden="true" />;
  }
}

export const Diabetes360Section: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(DIABETES_360_NODES[0].id);
  const revealRef = useRevealGroup([]);

  const activeNode =
    DIABETES_360_NODES.find((node) => node.id === selectedId) || DIABETES_360_NODES[0];

  return (
    <section
      id="diabetes-360"
      ref={revealRef}
      className="scroll-mt-24 bg-[#FAF5E9] py-16 sm:py-24 border-y border-[#E8CD83]/45"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#123B8C] mb-2">
              Integrated Complication-Prevention Ecosystem
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#15243B] tracking-tight">
              Diabetes 360° Care: Every Discipline Connected Around You
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#66758A] max-w-xl" data-reveal>
            Diabetes affects multiple organs simultaneously. Our unified model links glycemic control with eight core clinical touchpoints in one synchronized visit via our Diabetes Electronic Medical Record (DEMR).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Coordinated Hub + 8 Connected Care Nodes */}
          <div
            data-reveal
            className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-[#E3E9F2] flex flex-col justify-between"
          >
            {/* Central Coordinating Hub Banner */}
            <div className="rounded-xl bg-[#09265F] text-white p-5 sm:p-6 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#E8CD83]">
                  Central Care Hub · DEMR Synchronized
                </p>
                <h3 className="text-xl font-bold text-white mt-1">
                  Diabetes Management &amp; Complication Screening
                </h3>
              </div>
              <span className="font-mono-num text-xs font-semibold text-[#F7D978] shrink-0">
                8 Connected Pillars
              </span>
            </div>

            {/* 8 Connected Spoke Selector Grid */}
            <div
              role="tablist"
              aria-label="Diabetes 360 Care Disciplines"
              className="grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {DIABETES_360_NODES.map((node) => {
                const isActive = node.id === activeNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(node.id)}
                    className={`group text-left rounded-xl p-4 border transition-all duration-200 flex flex-col justify-between min-h-[116px] ${
                      isActive
                        ? 'bg-[#EEF4FC] border-[#123B8C] shadow-xs'
                        : 'bg-[#FCFBF8] border-[#E3E9F2] hover:border-[#123B8C]/60 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                          isActive ? 'bg-[#D6AD45]' : 'bg-[#EEF4FC] group-hover:bg-[#E3ECFA]'
                        }`}
                      >
                        {renderNodeIcon(node.iconName, isActive)}
                      </span>
                      <span
                        className={`font-mono-num text-[11px] font-semibold ${
                          isActive ? 'text-[#123B8C]' : 'text-[#66758A]'
                        }`}
                      >
                        {node.index}
                      </span>
                    </div>
                    <div className="mt-3">
                      <p
                        className={`text-sm font-bold leading-snug ${
                          isActive ? 'text-[#09265F]' : 'text-[#15243B]'
                        }`}
                      >
                        {node.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <p className="mt-5 text-xs text-[#66758A] flex items-center justify-between border-t border-[#E3E9F2] pt-4">
              <span>Select any pillar above to inspect how it connects with your diabetes care plan.</span>
              <span className="font-mono-num font-semibold text-[#123B8C] hidden sm:inline">
                {activeNode.index} / 08
              </span>
            </p>
          </div>

          {/* Right: Active Spoke Coordination Detail Card */}
          <div
            data-reveal
            role="tabpanel"
            aria-label={activeNode.title}
            className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-[#E3E9F2] flex flex-col justify-between"
          >
            <div>
              <div className="h-0.5 w-14 bg-[#D6AD45] rounded-full mb-5" />
              <div className="flex items-center gap-3 mb-3">
                <span className="w-11 h-11 rounded-xl bg-[#EEF4FC] flex items-center justify-center shrink-0">
                  {renderNodeIcon(activeNode.iconName, false)}
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#123B8C]">
                    360° Connected Pillar · {activeNode.index}
                  </p>
                  <h3 className="text-2xl font-bold text-[#15243B]">{activeNode.title}</h3>
                </div>
              </div>

              <p className="text-xs font-semibold text-[#66758A] uppercase tracking-wider mt-4">
                {activeNode.role}
              </p>

              <p className="mt-3 text-sm sm:text-base text-[#15243B]/90 leading-relaxed">
                {activeNode.summary}
              </p>

              <div className="mt-6 pt-5 border-t border-[#E3E9F2] space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#123B8C]">
                  Coordinated Care Protocol
                </p>
                <ul className="space-y-2.5">
                  {activeNode.coordinatedCare.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-[#15243B]">
                      <CheckCircle2
                        className="w-4 h-4 text-[#123B8C] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#E3E9F2] flex flex-wrap items-center justify-between gap-3">
              <Link
                to={activeNode.route}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#123B8C] text-white text-sm font-semibold hover:bg-[#09265F] transition-colors"
              >
                <span>{activeNode.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/book-appointment"
                className="text-sm font-semibold text-[#123B8C] hover:underline"
              >
                Schedule 360° Screening →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
