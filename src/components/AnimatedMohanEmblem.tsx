import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion, registerGsapPlugins } from '../animations/gsapSetup';

registerGsapPlugins();

const FLOATING_BADGES = [
  {
    id: 'nabh',
    code: 'N',
    title: 'NABH',
    subtitle: 'Accredited hospital',
    positionClass: 'sm:-top-1 sm:-left-6 lg:-left-2 xl:-left-10',
  },
  {
    id: 'idf',
    code: 'IDF',
    title: 'Centre of Excellence',
    subtitle: 'International Diabetes Federation',
    positionClass: 'sm:top-[50%] sm:left-[79%] lg:left-[78%] xl:left-[79%] sm:-translate-y-1/2',
  },
  {
    id: 'patients',
    code: '10L+',
    title: 'Patients',
    subtitle: 'Trusted since 1991',
    positionClass: 'sm:bottom-2 sm:-left-4 lg:-left-1 xl:-left-8',
  },
] as const;

export const AnimatedMohanEmblem: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const outerOrbitRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLDivElement>(null);
  const blueCircleGroupRef = useRef<SVGGElement>(null);
  const blueCircleMainRef = useRef<SVGCircleElement>(null);
  const letterMGroupRef = useRef<SVGGElement>(null);
  const letterMPathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const root = containerRef.current;
      const blueGroup = blueCircleGroupRef.current;
      const blueCircle = blueCircleMainRef.current;
      const letterGroup = letterMGroupRef.current;
      const letterPath = letterMPathRef.current;
      const outerOrbit = outerOrbitRef.current;
      const disc = discRef.current;
      if (!root || !blueGroup || !blueCircle || !letterGroup || !letterPath) return;

      const bluePerimeter = 2 * Math.PI * 76;
      const letterLength = letterPath.getTotalLength();
      const badges = root.querySelectorAll('[data-emblem-badge]');

      if (prefersReducedMotion()) {
        gsap.set([blueCircle, letterPath], { strokeDasharray: 'none', strokeDashoffset: 0 });
        gsap.set([letterGroup, disc, badges], { opacity: 1, scale: 1, y: 0 });
        return;
      }

      // Prepare initial hidden states:
      // 1) Blue circle ready to sweep in and rotate continuously
      gsap.set(blueCircle, {
        strokeDasharray: bluePerimeter,
        strokeDashoffset: bluePerimeter,
      });
      gsap.set(blueGroup, {
        rotation: 0,
        svgOrigin: '120 120',
      });

      // 2) Letter M completely hidden until AFTER blue circle rotates
      gsap.set(letterPath, {
        strokeDasharray: letterLength,
        strokeDashoffset: letterLength,
      });
      gsap.set(letterGroup, {
        opacity: 0,
        scale: 0.86,
        svgOrigin: '120 120',
      });

      gsap.set(badges, { opacity: 0, y: 14, scale: 0.94 });

      // Continuous rotation starts immediately for the blue circle (and subtle counter-orbit for gold dashed ring)
      gsap.to(blueGroup, {
        rotation: 360,
        duration: 6.5,
        repeat: -1,
        ease: 'none',
        svgOrigin: '120 120',
      });

      if (outerOrbit) {
        gsap.to(outerOrbit, {
          rotation: -360,
          duration: 30,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });
      }

      // Sequenced master entrance timeline:
      // Step 1 (0s - 1.1s): Gold medallion disc + blue circle sweep in and rotate clearly
      // Step 2 (1.1s - 2.05s): THEN letter M draws & appears inside the rotating blue circle
      // Step 3 (1.55s+): Trust badges appear cleanly outside the emblem
      const master = gsap.timeline();

      if (disc) {
        master.fromTo(
          disc,
          { scale: 0.88, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.55, ease: 'power3.out' }
        );
      }

      master.to(
        blueCircle,
        {
          strokeDashoffset: 0,
          duration: 0.85,
          ease: 'power2.out',
        },
        0.05
      );

      master
        .to(
          letterGroup,
          {
            opacity: 1,
            scale: 1,
            duration: 0.45,
            ease: 'back.out(1.6)',
          },
          1.1
        )
        .to(
          letterPath,
          {
            strokeDashoffset: 0,
            duration: 0.95,
            ease: 'power2.inOut',
          },
          1.1
        );

      if (badges.length) {
        master.to(
          badges,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.14,
            ease: 'back.out(1.4)',
            clearProps: 'transform,opacity',
          },
          1.55
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      data-testid="animated-mohan-emblem"
      className="flex flex-col items-center w-full select-none"
    >
      {/* Orbital Medallion Stage */}
      <div className="relative mx-auto xl:-translate-x-8 w-[276px] h-[276px] sm:w-[340px] sm:h-[340px] lg:w-[310px] lg:h-[310px] xl:w-[400px] xl:h-[400px] flex items-center justify-center">
        {/* Outer dashed gold orbit ring */}
        <div
          ref={outerOrbitRef}
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-dashed border-[#D6AD45]/45 pointer-events-none"
        />

        {/* Middle faint solid orbit ring */}
        <div
          aria-hidden="true"
          className="absolute inset-5 sm:inset-6 rounded-full border border-white/15 pointer-events-none"
        />

        {/* Subtle royal ambient glow */}
        <div
          aria-hidden="true"
          className="absolute inset-8 sm:inset-10 rounded-full bg-[#286BD1]/25 blur-2xl pointer-events-none"
        />

        {/* Central Gold-Bordered White Emblem Disc */}
        <div
          ref={discRef}
          className="relative w-[212px] h-[212px] sm:w-[270px] sm:h-[270px] lg:w-[240px] lg:h-[240px] xl:w-[304px] xl:h-[304px] rounded-full bg-white border-[5px] sm:border-[6px] border-[#BDA351] shadow-[0_24px_64px_rgba(3,10,42,0.55),inset_0_12px_28px_rgba(18,59,140,0.08)] flex items-center justify-center p-2"
        >
          <svg
            viewBox="0 0 240 240"
            role="img"
            aria-label="Dr. Mohan's Diabetes Specialities Centre rotating emblem with letter M"
            className="w-full h-full overflow-visible"
          >
            <defs>
              <linearGradient id="mohanBlueRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1B30A2" />
                <stop offset="45%" stopColor="#2F46C6" />
                <stop offset="78%" stopColor="#5276F7" />
                <stop offset="100%" stopColor="#1E36B0" />
              </linearGradient>
              <linearGradient id="mohanRedBrushGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#DC3A31" />
                <stop offset="55%" stopColor="#E7483F" />
                <stop offset="100%" stopColor="#D6362E" />
              </linearGradient>
            </defs>

            {/* 1. Continuously rotating blue circle */}
            <g ref={blueCircleGroupRef} data-emblem-blue-circle>
              <circle
                ref={blueCircleMainRef}
                cx="120"
                cy="120"
                r="76"
                fill="none"
                stroke="url(#mohanBlueRingGrad)"
                strokeWidth="21"
                strokeLinecap="round"
              />
            </g>

            {/* 2. Authentic 3-pillar italic cursive red letter M appearing inside after rotation begins */}
            <g ref={letterMGroupRef} data-emblem-letter-m>
              <path
                ref={letterMPathRef}
                d="M 85 83 L 68 153 C 77 124, 96 90, 111 91 C 122 92, 108 128, 103 153 C 115 123, 134 90, 149 91 C 160 92, 146 130, 147 151 C 149 162, 169 149, 189 124"
                fill="none"
                stroke="url(#mohanRedBrushGrad)"
                strokeWidth="16"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </svg>
        </div>

        {/* Desktop >= xl Floating Accreditation & Trust Cards positioned cleanly outside the M logo */}
        {FLOATING_BADGES.map((badge) => (
          <div
            key={badge.id}
            data-emblem-badge
            className={`hidden xl:flex absolute z-20 ${badge.positionClass} items-center gap-2.5 bg-white text-[#15243B] rounded-2xl px-3.5 py-2.5 shadow-[0_14px_34px_rgba(5,14,52,0.32)] border border-white/80 whitespace-nowrap`}
          >
            <span className="shrink-0 w-9 h-9 rounded-lg bg-[#EEF2FF] text-[#283B9C] font-extrabold text-[13px] flex items-center justify-center tracking-tight">
              {badge.code}
            </span>
            <span className="leading-tight">
              <span className="block text-[13px] font-bold text-[#15243B]">
                {badge.title}
              </span>
              <span className="block text-[11px] text-[#66758A]">
                {badge.subtitle}
              </span>
            </span>
          </div>
        ))}
      </div>

      {/* Mobile / Tablet / Compact Laptop (< xl) Trust Cards docked below the emblem with zero overlap */}
      <div className="xl:hidden mt-5 flex flex-wrap items-center justify-center gap-2.5 px-1">
        {FLOATING_BADGES.map((badge) => (
          <div
            key={badge.id}
            data-emblem-badge
            className="flex items-center gap-2 bg-white text-[#15243B] rounded-xl px-3 py-2 shadow-[0_10px_24px_rgba(5,14,52,0.28)] border border-white/80"
          >
            <span className="shrink-0 w-7 h-7 rounded-lg bg-[#EEF2FF] text-[#283B9C] font-extrabold text-[11px] flex items-center justify-center tracking-tight">
              {badge.code}
            </span>
            <span className="leading-tight">
              <span className="block text-[11.5px] font-bold text-[#15243B]">
                {badge.title}
              </span>
              <span className="block text-[10px] text-[#66758A]">
                {badge.subtitle}
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
