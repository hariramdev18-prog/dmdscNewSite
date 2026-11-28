import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../animations/gsapSetup';
import { SafeImage } from './SafeImage';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface PageHeroProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  image?: string;
  imagePosition?: string;
  ctaLabel?: string;
  ctaPath?: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  kicker,
  title,
  subtitle,
  breadcrumbs,
  image,
  imagePosition = 'object-center',
  ctaLabel,
  ctaPath,
}) => {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const items = heroRef.current?.querySelectorAll('[data-hero-stagger]');
      if (items?.length) {
        gsap.from(items, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="royal-gradient-bg text-white pt-28 pb-14 sm:pt-32 lg:pt-36 sm:pb-16 relative overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 relative z-10">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5" data-hero-stagger>
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/75">
              <li>
                <Link to="/" className="hover:text-[#E8CD83] transition-colors">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((b, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-[#E8CD83]/70" aria-hidden="true" />
                  {b.path ? (
                    <Link to={b.path} className="hover:text-[#E8CD83] transition-colors">
                      {b.label}
                    </Link>
                  ) : (
                    <span className="text-[#F4E6BE] font-medium">{b.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className={image ? 'lg:col-span-7' : 'lg:col-span-9'}>
            {kicker && (
              <p
                data-hero-stagger
                className="text-xs font-semibold uppercase tracking-widest text-[#E8CD83] mb-3"
              >
                {kicker}
              </p>
            )}
            <h1
              data-hero-stagger
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]"
            >
              {title}
            </h1>
            {subtitle && (
              <p
                data-hero-stagger
                className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl"
              >
                {subtitle}
              </p>
            )}
            {ctaLabel && ctaPath && (
              <div data-hero-stagger className="mt-6">
                <Link
                  to={ctaPath}
                  className="inline-flex items-center px-6 py-3 rounded-xl bg-[#D6AD45] text-[#09265F] text-sm font-semibold hover:bg-[#E8CD83] transition-colors"
                >
                  {ctaLabel}
                </Link>
              </div>
            )}
          </div>

          {image && (
            <div data-hero-stagger className="lg:col-span-5">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
                <SafeImage
                  src={image}
                  alt={title}
                  loading="eager"
                  objectPosition={imagePosition}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
