import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Phone, Search, X } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, prefersReducedMotion, registerGsapPlugins } from '../animations/gsapSetup';
import { SITE_CONFIG } from '../data/siteConfig';
import { CENTRE_STATES } from '../data/centres';
import { GlobalSearchModal } from './GlobalSearchModal';

registerGsapPlugins();

type OpenMenuKey = 'about' | 'care' | 'centres' | null;
type NavKey = 'home' | 'about' | 'care' | 'packages' | 'doctors' | 'centres' | 'contact';

const SECTION_1_INSTITUTIONAL_LINKS = [
  { label: 'Research (MDRF)', path: '/research' },
  { label: 'Education Academy', path: '/education' },
  { label: 'DIRECT Charity', path: '/charity' },
  { label: 'Health Blog', path: '/blog' },
  { label: 'International Patients', path: '/international-patients' },
  { label: 'Careers', path: '/careers' },
] as const;

export const Header: React.FC = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<OpenMenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const topTierRef = useRef<HTMLDivElement>(null);
  const mainTierRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const megaMenuRef = useRef<HTMLDivElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const getActiveNavKey = useCallback((): NavKey | null => {
    if (pathname === '/') return 'home';
    if (
      pathname.startsWith('/about-us') ||
      pathname.startsWith('/awards') ||
      pathname.startsWith('/thandav') ||
      pathname.startsWith('/faqs') ||
      pathname.startsWith('/testimonials')
    ) {
      return 'about';
    }
    if (
      pathname.startsWith('/patient-care') ||
      pathname.startsWith('/diabetes-diet') ||
      pathname.startsWith('/surgeries') ||
      pathname.startsWith('/surgical-services') ||
      pathname.startsWith('/home-care') ||
      pathname.startsWith('/precision-diabetes') ||
      pathname.startsWith('/department-of-sleep')
    ) {
      return 'care';
    }
    if (pathname.startsWith('/health-package') || pathname.startsWith('/lab')) return 'packages';
    if (pathname.startsWith('/doctors')) return 'doctors';
    if (pathname.startsWith('/our-diabetes-centers') || pathname.startsWith('/diabetes-centre-locations')) {
      return 'centres';
    }
    if (pathname.startsWith('/contact-us') || pathname.startsWith('/enquiry')) return 'contact';
    return null;
  }, [pathname]);

  const activeNavKey = getActiveNavKey();

  const moveGoldIndicator = useCallback((targetEl: HTMLElement | null, immediate = false) => {
    const indicator = indicatorRef.current;
    const nav = navRef.current;
    if (!indicator || !nav) return;

    if (!targetEl) {
      gsap.to(indicator, { opacity: 0, width: 0, duration: immediate ? 0 : 0.2, ease: 'power2.out' });
      return;
    }

    const navRect = nav.getBoundingClientRect();
    const targetRect = targetEl.getBoundingClientRect();
    const x = targetRect.left - navRect.left;
    const width = targetRect.width;

    if (immediate || prefersReducedMotion()) {
      gsap.set(indicator, { x, width, opacity: 1 });
    } else {
      gsap.to(indicator, {
        x,
        width,
        opacity: 1,
        duration: 0.35,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // 1. Master Header Entrance + GSAP ScrollTrigger Collapse (Section 1) + Progress Scrub
  useGSAP(
    () => {
      const topTier = topTierRef.current;
      const mainTier = mainTierRef.current;
      const progressBar = progressBarRef.current;
      const navItems = navRef.current?.querySelectorAll('[data-nav-key]');

      if (!prefersReducedMotion()) {
        const entranceTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        if (topTier) {
          entranceTl.from(topTier, {
            y: -16,
            opacity: 0,
            duration: 0.5,
            clearProps: 'transform,opacity',
          });
        }
        if (mainTier) {
          entranceTl.from(
            mainTier,
            {
              y: -12,
              opacity: 0,
              duration: 0.5,
              clearProps: 'transform,opacity',
            },
            '-=0.32'
          );
        }
        if (navItems?.length) {
          entranceTl.from(
            navItems,
            {
              y: -8,
              opacity: 0,
              duration: 0.45,
              stagger: 0.04,
              clearProps: 'transform,opacity',
            },
            '-=0.35'
          );
        }
      }

      // ScrollTrigger: Collapse Section 1 (Institutional Utility Bar) & Condense Section 2 on scroll
      const collapseTopTier = (shouldCondense: boolean) => {
        setScrolled(shouldCondense);
        if (!topTier) return;

        if (prefersReducedMotion()) {
          gsap.set(topTier, {
            height: shouldCondense ? 0 : 'auto',
            opacity: shouldCondense ? 0 : 1,
            pointerEvents: shouldCondense ? 'none' : 'auto',
          });
          return;
        }

        if (shouldCondense) {
          gsap.to(topTier, {
            height: 0,
            opacity: 0,
            y: -8,
            duration: 0.32,
            ease: 'power3.inOut',
            pointerEvents: 'none',
            overwrite: 'auto',
          });
        } else {
          gsap.to(topTier, {
            height: 'auto',
            opacity: 1,
            y: 0,
            duration: 0.35,
            ease: 'power3.out',
            pointerEvents: 'auto',
            overwrite: 'auto',
          });
        }
      };

      const condTrigger = ScrollTrigger.create({
        start: 48,
        end: 'max',
        onEnter: () => collapseTopTier(true),
        onLeaveBack: () => collapseTopTier(false),
      });

      // Sync initial position if loaded mid-scroll
      if (window.scrollY > 48) {
        collapseTopTier(true);
      }

      // ScrollTrigger: Scrubbed Gold Scroll Progress Bar along bottom hairline of Section 2
      let progressTween: gsap.core.Tween | null = null;
      if (progressBar) {
        gsap.set(progressBar, { scaleX: 0, transformOrigin: 'left center' });
        progressTween = gsap.to(progressBar, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.15,
          },
        });
      }

      return () => {
        condTrigger.kill();
        progressTween?.scrollTrigger?.kill();
        progressTween?.kill();
      };
    },
    { scope: headerRef }
  );

  // 2. Keep GSAP sliding Gold Active Indicator synced to active route & viewport resize
  useEffect(() => {
    const syncToActive = (immediate = false) => {
      if (!navRef.current) return;
      if (!activeNavKey) {
        moveGoldIndicator(null, immediate);
        return;
      }
      const el = navRef.current.querySelector<HTMLElement>(`[data-nav-key="${activeNavKey}"]`);
      moveGoldIndicator(el, immediate);
    };

    const raf = requestAnimationFrame(() => syncToActive(false));
    const onResize = () => syncToActive(true);
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [activeNavKey, scrolled, moveGoldIndicator]);

  // 3. Mega Menu / Dropdown Clip-Path + Staggered GSAP Reveal
  useGSAP(
    () => {
      if (!openMenu || !megaMenuRef.current || prefersReducedMotion()) return;
      const panel = megaMenuRef.current;
      const items = panel.querySelectorAll('[data-menu-item]');

      const tl = gsap.timeline();
      tl.fromTo(
        panel,
        { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' },
        { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.32, ease: 'power3.out', clearProps: 'clipPath' }
      );
      if (items.length) {
        tl.fromTo(
          items,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.28, stagger: 0.016, ease: 'power2.out', clearProps: 'transform,opacity' },
          '-=0.18'
        );
      }
    },
    { dependencies: [openMenu] }
  );

  // 4. Mobile Full-Screen 2-Section Drawer Timeline
  useGSAP(
    () => {
      if (!mobileOpen || !mobileDrawerRef.current || prefersReducedMotion()) return;
      const links = mobileDrawerRef.current.querySelectorAll('[data-mobile-item]');
      gsap.fromTo(
        mobileDrawerRef.current,
        { opacity: 0, xPercent: 8 },
        { opacity: 1, xPercent: 0, duration: 0.35, ease: 'power3.out' }
      );
      gsap.fromTo(
        links,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.35, stagger: 0.035, ease: 'power3.out', delay: 0.08 }
      );
    },
    { dependencies: [mobileOpen] }
  );

  const handleMouseEnter = (key: OpenMenuKey, el?: HTMLElement | null) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setOpenMenu(key);
    if (el) moveGoldIndicator(el);
  };

  const handleNavMouseLeave = () => {
    if (!navRef.current || !activeNavKey) {
      moveGoldIndicator(null);
      return;
    }
    const activeEl = navRef.current.querySelector<HTMLElement>(`[data-nav-key="${activeNavKey}"]`);
    moveGoldIndicator(activeEl);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
      handleNavMouseLeave();
    }, 150);
  };

  const linkClass = (active: boolean) =>
    `relative py-2 text-[12.5px] xl:text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors ${
      active ? 'text-[#123B8C] font-semibold' : 'text-[#15243B] hover:text-[#123B8C]'
    }`;

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={handleMouseLeave}
        className={`fixed top-0 inset-x-0 z-40 transition-shadow duration-300 ${
          scrolled ? 'shadow-md' : 'shadow-xs'
        }`}
      >
        {/* ============================================================ */}
        {/* MENU SECTION 1: TOP INSTITUTIONAL & UTILITY BAR              */}
        {/* Smoothly collapses on scroll via GSAP ScrollTrigger          */}
        {/* ============================================================ */}
        <div
          ref={topTierRef}
          data-header-section="institutional"
          aria-label="Institutional & Support Navigation"
          className="hidden lg:block overflow-hidden bg-[#09265F] border-b border-[#D6AD45]/30 text-white/90"
        >
          <div className="max-w-[1420px] mx-auto px-4 xl:px-6 h-9 flex items-center justify-between gap-4 text-[11px] xl:text-[12px]">
            {/* Left: Institutional & Academic Links */}
            <nav aria-label="Institutional & Resource Navigation" className="flex items-center gap-3 xl:gap-5">
              {SECTION_1_INSTITUTIONAL_LINKS.map((item) => {
                const active = pathname.startsWith(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`whitespace-nowrap shrink-0 transition-colors ${
                      active ? 'text-[#F7D978] font-semibold' : 'text-white/80 hover:text-[#F7D978]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right: IDRS Risk Test + 24/7 Helpline */}
            <div className="flex items-center gap-3 xl:gap-5 shrink-0">
              <Link
                to="/idrs-calculator"
                className={`whitespace-nowrap font-medium transition-colors ${
                  pathname.startsWith('/idrs-calculator')
                    ? 'text-[#F7D978]'
                    : 'text-[#E8CD83] hover:text-white'
                }`}
              >
                IDRS Risk Test
              </Link>
              <span className="h-3 w-px bg-white/20" aria-hidden="true" />
              <a
                href={SITE_CONFIG.helplineHref}
                className="inline-flex items-center gap-1.5 font-mono-num font-semibold text-white hover:text-[#F7D978] whitespace-nowrap transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#E8CD83]" aria-hidden="true" />
                <span>
                  <span className="hidden xl:inline">24/7 Helpline: </span>
                  {SITE_CONFIG.helpline}
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* MENU SECTION 2: MAIN CLINICAL NAVIGATION BAR                 */}
        {/* Condenses smoothly on scroll + GSAP sliding gold indicator   */}
        {/* ============================================================ */}
        <div
          ref={mainTierRef}
          data-header-section="clinical"
          className={`relative bg-white/95 backdrop-blur-md border-b border-[#E3E9F2] transition-all duration-300 ${
            scrolled ? 'py-2.5' : 'py-3.5'
          }`}
        >
          <div className="max-w-[1420px] mx-auto px-4 xl:px-6 flex items-center justify-between gap-3 xl:gap-4">
            {/* Official Logo */}
            <Link
              to="/"
              aria-label="Dr. Mohan's Diabetes Specialities Centre Home"
              className="shrink-0 rounded-xl px-1 py-0.5 transition-all"
            >
              <img
                src={SITE_CONFIG.logoUrl}
                alt="Dr. Mohan's Diabetes Specialities Centre"
                className={`w-auto object-contain transition-all duration-300 ${
                  scrolled ? 'h-7 xl:h-9' : 'h-8 xl:h-10'
                }`}
                referrerPolicy="no-referrer"
              />
            </Link>

            {/* Primary Clinical Navigation (Desktop >= lg) */}
            <nav
              ref={navRef}
              onMouseLeave={handleNavMouseLeave}
              aria-label="Primary Clinical Navigation"
              className="hidden lg:flex items-center gap-3 xl:gap-8 relative"
            >
              {/* Animated GSAP Sliding Gold Indicator */}
              <span
                ref={indicatorRef}
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-0.5 left-0 h-[2.5px] rounded-full bg-[#D6AD45] opacity-0"
              />

              <Link
                to="/"
                data-nav-key="home"
                onMouseEnter={(e) => {
                  setOpenMenu(null);
                  moveGoldIndicator(e.currentTarget);
                }}
                className={linkClass(activeNavKey === 'home')}
              >
                Home
              </Link>

              <div
                className="relative"
                onMouseEnter={(e) => handleMouseEnter('about', e.currentTarget.querySelector('button'))}
              >
                <button
                  type="button"
                  data-nav-key="about"
                  aria-expanded={openMenu === 'about'}
                  onClick={() => setOpenMenu(openMenu === 'about' ? null : 'about')}
                  className={`flex items-center gap-1 ${linkClass(activeNavKey === 'about')}`}
                >
                  <span>About Us</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 opacity-80 transition-transform duration-200 ${
                      openMenu === 'about' ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div
                className="relative"
                onMouseEnter={(e) => handleMouseEnter('care', e.currentTarget.querySelector('button'))}
              >
                <button
                  type="button"
                  data-nav-key="care"
                  aria-expanded={openMenu === 'care'}
                  onClick={() => setOpenMenu(openMenu === 'care' ? null : 'care')}
                  className={`flex items-center gap-1 ${linkClass(activeNavKey === 'care')}`}
                >
                  <span>Patient Care</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 opacity-80 transition-transform duration-200 ${
                      openMenu === 'care' ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <Link
                to="/health-package"
                data-nav-key="packages"
                onMouseEnter={(e) => {
                  setOpenMenu(null);
                  moveGoldIndicator(e.currentTarget);
                }}
                className={linkClass(activeNavKey === 'packages')}
              >
                Health Packages
              </Link>

              <Link
                to="/doctors"
                data-nav-key="doctors"
                onMouseEnter={(e) => {
                  setOpenMenu(null);
                  moveGoldIndicator(e.currentTarget);
                }}
                className={linkClass(activeNavKey === 'doctors')}
              >
                Doctors
              </Link>

              <div
                className="relative"
                onMouseEnter={(e) => handleMouseEnter('centres', e.currentTarget.querySelector('button'))}
              >
                <button
                  type="button"
                  data-nav-key="centres"
                  aria-expanded={openMenu === 'centres'}
                  onClick={() => setOpenMenu(openMenu === 'centres' ? null : 'centres')}
                  className={`flex items-center gap-1 ${linkClass(activeNavKey === 'centres')}`}
                >
                  <span>Our Centres</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 opacity-80 transition-transform duration-200 ${
                      openMenu === 'centres' ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <Link
                to="/contact-us"
                data-nav-key="contact"
                onMouseEnter={(e) => {
                  setOpenMenu(null);
                  moveGoldIndicator(e.currentTarget);
                }}
                className={linkClass(activeNavKey === 'contact')}
              >
                Contact Us
              </Link>
            </nav>

            {/* Right Action Controls */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search site"
                className="p-2 rounded-lg text-[#15243B] hover:text-[#123B8C] hover:bg-[#EEF4FC] transition-colors"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
              </button>

              <Link
                to="/book-appointment"
                className="hidden sm:inline-flex items-center justify-center px-3 xl:px-4 py-2 rounded-xl text-[12px] xl:text-[13px] font-semibold whitespace-nowrap shrink-0 bg-[#123B8C] text-white hover:bg-[#09265F] transition-all"
              >
                Book Appointment
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                className="lg:hidden p-2 rounded-lg text-[#15243B] hover:bg-[#EEF4FC] transition-colors"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* GSAP-Scrubbed Champagne Gold Scroll Progress Hairline */}
          <div
            ref={progressBarRef}
            data-scroll-progress
            aria-hidden="true"
            className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#D6AD45] via-[#F7D978] to-[#D6AD45]"
          />
        </div>

        {/* Mega Menu / Dropdown Panel */}
        {openMenu && (
          <div
            ref={megaMenuRef}
            onMouseEnter={() => {
              if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
            }}
            className="hidden lg:block absolute top-full inset-x-0 bg-white border-t border-b border-[#E3E9F2] shadow-xl"
          >
            <div className="max-w-[1420px] mx-auto px-6 py-7">
              {openMenu === 'about' && (
                <div className="grid grid-cols-12 gap-8 items-start">
                  <div className="col-span-4 pr-6 border-r border-[#E3E9F2]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#D6AD45] mb-2">
                      Institutional Heritage
                    </p>
                    <h3 className="text-xl font-bold text-[#15243B] mb-2">
                      35+ Years of Transforming Diabetes Care
                    </h3>
                    <p className="text-sm text-[#66758A] leading-relaxed mb-4">
                      Founded by Dr. V. Mohan and Dr. Rema Mohan, dedicated to achieving a diabetes complication-free world through clinical excellence and ethical research.
                    </p>
                    <Link
                      to="/about-us"
                      className="text-sm font-semibold text-[#123B8C] hover:underline"
                    >
                      Explore About Overview →
                    </Link>
                  </div>
                  <div className="col-span-8 grid grid-cols-3 gap-3">
                    {SITE_CONFIG.aboutSubmenu.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        data-menu-item
                        className="px-4 py-3 rounded-xl hover:bg-[#EEF4FC] text-sm font-medium text-[#15243B] hover:text-[#123B8C] transition-colors border border-transparent hover:border-[#E3E9F2]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {openMenu === 'care' && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-5 pb-3 border-b border-[#E3E9F2]">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#D6AD45]">
                        Comprehensive Multidisciplinary Care
                      </p>
                      <h3 className="text-lg font-bold text-[#15243B]">
                        All 22+ Specialized Diabetes Departments Under One Roof
                      </h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link
                        to="/#medical-specialties"
                        onClick={() => setOpenMenu(null)}
                        className="text-xs font-semibold px-3 py-2 rounded-lg bg-[#EEF4FC] text-[#123B8C] hover:bg-[#E3ECFA] transition-colors"
                      >
                        Medical Specialties
                      </Link>
                      <Link
                        to="/#diabetes-360"
                        onClick={() => setOpenMenu(null)}
                        className="text-xs font-semibold px-3 py-2 rounded-lg bg-[#EEF4FC] text-[#123B8C] hover:bg-[#E3ECFA] transition-colors"
                      >
                        Diabetes 360° Care
                      </Link>
                      <Link
                        to="/#healthcare-services"
                        onClick={() => setOpenMenu(null)}
                        className="text-xs font-semibold px-3 py-2 rounded-lg bg-[#EEF4FC] text-[#123B8C] hover:bg-[#E3ECFA] transition-colors"
                      >
                        Healthcare Services
                      </Link>
                      <Link
                        to="/idrs-calculator"
                        className="text-xs font-semibold px-3.5 py-2 rounded-lg bg-[#FAF5E9] text-[#09265F] hover:bg-[#F4E6BE] transition-colors"
                      >
                        IDRS Risk Test →
                      </Link>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-6">
                    {SITE_CONFIG.patientCareMegaGroups.map((group) => (
                      <div key={group.heading}>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#123B8C] mb-3 pb-1.5 border-b border-[#E3E9F2]">
                          {group.heading}
                        </h4>
                        <ul className="space-y-1.5">
                          {group.items.map((item) => (
                            <li key={item.path} data-menu-item>
                              <Link
                                to={item.path}
                                className="block py-1 text-sm text-[#15243B] hover:text-[#123B8C] hover:translate-x-0.5 transition-all"
                              >
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {openMenu === 'centres' && (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-4 pr-6 border-r border-[#E3E9F2]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#D6AD45] mb-2">
                      Pan-India Presence
                    </p>
                    <h3 className="text-xl font-bold text-[#15243B] mb-2">
                      52 Specialised Centres Across 8 States
                    </h3>
                    <p className="text-sm text-[#66758A] leading-relaxed mb-4">
                      Consistent IDF Centre of Excellence protocols across 34 Indian cities, anchored by our 75-bed Gopalapuram headquarters in Chennai.
                    </p>
                    <Link
                      to="/our-diabetes-centers"
                      className="inline-flex items-center px-4 py-2 rounded-lg bg-[#123B8C] text-white text-xs font-semibold hover:bg-[#09265F] transition-colors"
                    >
                      View All 52 Centres
                    </Link>
                  </div>
                  <div className="col-span-8 grid grid-cols-4 gap-3">
                    {CENTRE_STATES.map((st) => (
                      <Link
                        key={st.slug}
                        to={`/our-diabetes-centers?state=${encodeURIComponent(st.state)}`}
                        data-menu-item
                        className="p-3.5 rounded-xl border border-[#E3E9F2] hover:border-[#123B8C] hover:bg-[#EEF4FC]/60 transition-colors"
                      >
                        <p className="text-sm font-semibold text-[#15243B]">{st.state}</p>
                        <p className="text-xs text-[#66758A] mt-0.5 tabular-nums">
                          {st.centres.length} {st.centres.length === 1 ? 'Centre' : 'Centres'}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* ============================================================ */}
      {/* FULL-SCREEN MOBILE DRAWER ORGANIZED INTO 2 MENU SECTIONS     */}
      {/* ============================================================ */}
      {mobileOpen && (
        <div
          ref={mobileDrawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-[#09265F] text-white overflow-y-auto flex flex-col"
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/15">
            <div className="bg-white rounded-xl px-2.5 py-1.5">
              <img
                src={SITE_CONFIG.logoUrl}
                alt="Dr. Mohan's Diabetes Specialities Centre"
                className="h-8 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close mobile menu"
              className="p-2.5 rounded-xl bg-white/10 text-white hover:bg-white/20"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 px-5 py-6 space-y-6">
            {/* Mobile Section 1: Clinical Care & Network */}
            <div className="space-y-1">
              <p
                data-mobile-item
                className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E8CD83] pb-2"
              >
                Section 01 · Clinical Care & Centres
              </p>

              <Link
                to="/"
                data-mobile-item
                className="block py-2.5 text-lg font-semibold border-b border-white/10"
              >
                Home
              </Link>

              <div data-mobile-item className="border-b border-white/10">
                <button
                  type="button"
                  aria-expanded={mobileExpanded === 'care'}
                  onClick={() => setMobileExpanded(mobileExpanded === 'care' ? null : 'care')}
                  className="w-full flex items-center justify-between py-2.5 text-lg font-semibold text-left"
                >
                  <span>Patient Care (22+ Departments)</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${mobileExpanded === 'care' ? 'rotate-180' : ''}`}
                  />
                </button>
                {mobileExpanded === 'care' && (
                  <div className="pb-4 pl-3 space-y-4">
                    {SITE_CONFIG.patientCareMegaGroups.map((g) => (
                      <div key={g.heading}>
                        <p className="text-xs uppercase tracking-wider text-white/60 mb-1.5">
                          {g.heading}
                        </p>
                        <div className="grid grid-cols-2 gap-1.5">
                          {g.items.map((item) => (
                            <Link
                              key={item.path}
                              to={item.path}
                              className="py-1 text-sm text-[#E8CD83]"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/health-package"
                data-mobile-item
                className="block py-2.5 text-lg font-semibold border-b border-white/10"
              >
                Health Packages
              </Link>
              <Link
                to="/doctors"
                data-mobile-item
                className="block py-2.5 text-lg font-semibold border-b border-white/10"
              >
                Doctors (76 Specialists)
              </Link>
              <Link
                to="/our-diabetes-centers"
                data-mobile-item
                className="block py-2.5 text-lg font-semibold border-b border-white/10"
              >
                Our Centres (52 Locations)
              </Link>
              <Link
                to="/idrs-calculator"
                data-mobile-item
                className="block py-2.5 text-lg font-semibold border-b border-white/10"
              >
                IDRS Diabetes Risk Calculator
              </Link>
              <Link
                to="/contact-us"
                data-mobile-item
                className="block py-2.5 text-lg font-semibold border-b border-white/10"
              >
                Contact Us
              </Link>
            </div>

            {/* Mobile Section 2: Institution, Research & Community */}
            <div className="space-y-1">
              <p
                data-mobile-item
                className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E8CD83] pb-2"
              >
                Section 02 · Institution, Research & Resources
              </p>

              <div data-mobile-item className="border-b border-white/10">
                <button
                  type="button"
                  aria-expanded={mobileExpanded === 'about'}
                  onClick={() => setMobileExpanded(mobileExpanded === 'about' ? null : 'about')}
                  className="w-full flex items-center justify-between py-2.5 text-lg font-semibold text-left"
                >
                  <span>About Us & Heritage</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${mobileExpanded === 'about' ? 'rotate-180' : ''}`}
                  />
                </button>
                {mobileExpanded === 'about' && (
                  <div className="pb-3 pl-3 space-y-2">
                    {SITE_CONFIG.aboutSubmenu.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="block py-1.5 text-sm text-[#E8CD83]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {SECTION_1_INSTITUTIONAL_LINKS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  data-mobile-item
                  className="block py-2.5 text-base font-medium text-white/90 border-b border-white/10"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="p-5 border-t border-white/15 bg-[#071D49] space-y-3">
            <Link
              to="/book-appointment"
              className="block w-full text-center py-3.5 rounded-xl bg-[#D6AD45] text-[#09265F] font-bold text-base"
            >
              Book an Appointment
            </Link>
            <a
              href={SITE_CONFIG.helplineHref}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-white/25 text-sm font-medium text-white"
            >
              <Phone className="w-4 h-4 text-[#E8CD83]" aria-hidden="true" />
              <span>24/7 Helpline: {SITE_CONFIG.helpline}</span>
            </a>
          </div>
        </div>
      )}

      <GlobalSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};
