import React, { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Pause,
  Play,
  Phone,
} from "lucide-react";
import {
  ABOUT_PILLARS,
  AWARDS,
  CAMPUS_IMAGE,
  EXERCISE_VIDEOS,
  HEALTH_POSTS,
  HUB_CATEGORIES,
  LEADERS,
  RECIPE_CATEGORIES,
  RECIPES,
  REGIONS,
} from "../data/clinicData";
import { useGSAP } from "@gsap/react";
import { ResilientImage } from "../components/ResilientImage";
import {
  gsap,
  prefersReducedMotion,
  registerGsapPlugins,
} from "../animations/gsapSetup";
import { useRevealGroup } from "../animations/hooks";
import { SITE_CONFIG } from "../data/siteConfig";
import { DOCTORS } from "../data/doctors";
import { ABOUT_DATA } from "../data/about";
import { SafeImage } from "../components/SafeImage";
import { MedicalSpecialtiesSection } from "../components/MedicalSpecialtiesSection";
import { HealthcareServicesSection } from "../components/HealthcareServicesSection";
import { AppointmentForm } from "../components/AppointmentForm";
import { SeoHead } from "../components/SeoHead";
import { HeroActions } from "../components/HeroActions";

registerGsapPlugins();

const HERO_STATS = [
  { value: "1991", label: "Serving since" },
  { value: "52", label: "Centres" },
  { value: "8", label: "States" },
  { value: "130+", label: "Doctors" },
  { value: "10L+", label: "Patients" },
];

const TICKER_ITEMS = [
  "Since 1991",
  "NABH Accredited",
  "IDF Centre of Excellence",
  "WHO Collaborating Centre",
  "Padma Shri Dr. V. Mohan",
  "52 Centres · 8 States",
  "24/7 Helpline",
];

const TECH_ITEMS = [
  { index: "01", title: "Digital Diabetes Care" },
  { index: "02", title: "Precision Diabetes Care with Genetic Test" },
  { index: "03", title: "Precision Therapy" },
];

const CARE_360_ITEMS = [
  "Physio",
  "Diet",
  "Pregnancy & GDM",
  "Weight Loss",
  "Stress Management",
  "Yoga",
  "Corporate Wellness",
  "Sleep & Gut",
  "Home Care",
  "Lab",
  "Pharmacy",
];

const KC_TABS = [
  { id: "recipes", label: "Health Recipes" },
  { id: "education", label: "Education & Doctor Talks" },
  { id: "fitness", label: "Fitness Videos" },
] as const;

type KcTab = (typeof KC_TABS)[number]["id"];

export const HomePage: React.FC = () => {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [activeRegion, setActiveRegion] = useState(0);
  const [activeVid, setActiveVid] = useState(0);
  const [kcTab, setKcTab] = useState<KcTab>("recipes");
  const curRegion = REGIONS[activeRegion] ?? REGIONS[0];
  const [recipeCat, setRecipeCat] =
    useState<(typeof RECIPE_CATEGORIES)[number]>("All");
  const [hubCat, setHubCat] = useState<(typeof HUB_CATEGORIES)[number]>("All");

  const heroRef = useRef<HTMLElement>(null);
  const heroImageWrapRef = useRef<HTMLDivElement>(null);
  const testimonialCardRef = useRef<HTMLDivElement>(null);

  const doctorsRevealRef = useRevealGroup([]);

  const filteredRecipes = RECIPES.filter(
    (r) => recipeCat === "All" || r.category === recipeCat,
  ).slice(0, 4);

  const curVid = EXERCISE_VIDEOS[activeVid] ?? EXERCISE_VIDEOS[0];
  const filteredPosts = HEALTH_POSTS.filter(
    (p) => hubCat === "All" || p.category === hubCat,
  ).slice(0, 3);

  // 1. Hero emblem gentle scroll-out parallax (desktop only)
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const root = heroRef.current;
      if (!root) return;

      const emblemWrap = heroImageWrapRef.current;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        if (emblemWrap) {
          gsap.fromTo(
            emblemWrap,
            { y: 0 },
            {
              y: 26,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top top",
                end: "bottom top",
                scrub: 0.7,
              },
            },
          );
        }
      });

      return () => mm.revert();
    },
    { scope: heroRef },
  );

  // 2. Testimonial auto-advance (paused on hover/focus)
  React.useEffect(() => {
    if (carouselPaused) return;
    const timer = window.setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % ABOUT_DATA.testimonials.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [carouselPaused]);

  useGSAP(
    () => {
      if (!testimonialCardRef.current || prefersReducedMotion()) return;
      gsap.fromTo(
        testimonialCardRef.current,
        { opacity: 0, y: 12, scale: 0.99 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.45,
          ease: "power2.out",
          clearProps: "transform,opacity",
        },
      );
    },
    { dependencies: [testimonialIdx] },
  );

  const featuredDoctors = useMemo(() => {
    const prioritySlugs = [
      "dr-v-mohan",
      "dr-r-m-anjana",
      "dr-ranjit-unnikrishnan-i",
      "dr-r-rajalakshmi",
      "dr-aswin-s-krishna",
      "dr-balamurugan-r",
      "dr-ramnarayan-v",
      "dr-mahalakshmi-r-shetty",
    ];
    const priority = prioritySlugs
      .map((slug) => DOCTORS.find((d) => d.slug === slug))
      .filter((d): d is (typeof DOCTORS)[number] => Boolean(d));
    if (priority.length >= 8) return priority.slice(0, 8);
    const extras = DOCTORS.filter(
      (d) => !prioritySlugs.includes(d.slug) && d.image,
    ).slice(0, 8 - priority.length);
    return [...priority, ...extras];
  }, []);

  const currentTestimonial = ABOUT_DATA.testimonials[testimonialIdx];

  return (
    <div>
      <SeoHead
        title="Dr. Mohan's Diabetes Specialities Centre | Best Diabetes Hospital"
        description="Precision diabetes care, specialised diabetes technology, Diabetes 360° care, and integrated multispeciality healthcare across 52 centres in India."
        path="/"
      />

      {/* SECTION 1: HERO */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-[radial-gradient(1100px_600px_at_82%_30%,#1B4BD0_0%,#0F2E86_38%,#071B4D_78%)] text-white"
      >
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 px-6 pb-24 pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:pt-40">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E6C65C]">
              Since 1991 · Chennai to the nation · 24/7 Helpline +91 96771 88888
            </p>
            <h1 className="font-serif-display mt-4 mb-6 text-[42px] leading-[1.03] text-balance sm:text-[56px] lg:text-[74px]">
              Comprehensive Diabetes Care{" "}
              <em className="hero-headline-gradient not-italic">
                under one roof.
              </em>
            </h1>
            <p className="max-w-[600px] text-[17px] leading-[1.65] text-[#C9D5F5] sm:text-[18px]">
              From your first sugar test to eye, foot, heart, kidney, gut and
              sleep care, our specialists work as one team, so you do not run
              from clinic to clinic.
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              {/* <Link
                to="/doctors"
                className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-gradient-to-br from-[#E6C65C] to-[#C9A227] px-7 text-[15px] font-bold text-[#071B4D] shadow-[0_10px_24px_rgba(201,162,39,0.35)] transition-transform hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(201,162,39,0.5)]"
              >
                Find a Doctor
              </Link>
              <Link
                to="/our-diabetes-centers"
                className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border-2 border-white/45 px-7 text-[15px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white hover:text-[#071B4D]"
              >
                Find a Location
              </Link> */}
              <HeroActions />
            </div>
          </div>

          {/* Animated Emblem Stage */}
          <div
            ref={heroImageWrapRef}
            className="relative mx-auto aspect-square w-full max-w-[460px] lg:max-w-[540px]"
          >
            <div className="animate-spin-slow absolute inset-0 rounded-full border-[1.5px] border-dashed border-[#E6C65C]/55" />
            <div className="absolute inset-[9%] rounded-full border border-white/20" />
            <div className="absolute inset-[16%] flex items-center justify-center rounded-full bg-white shadow-[0_30px_80px_rgba(0,0,0,0.45),0_0_0_6px_rgba(230,198,92,0.85),0_0_0_14px_rgba(230,198,92,0.18)]">
              <svg
                className="mlogo-loop h-[92%] w-[92%] overflow-visible"
                viewBox="0 0 1920 1920"
                role="img"
                aria-label="Dr. Mohan's M logo"
              >
                <circle
                  className="ml-ring"
                  cx="960"
                  cy="960"
                  r="700"
                  fill="none"
                  stroke="#0A55CC"
                  strokeWidth="160"
                  pathLength="100"
                  transform="rotate(-90 960 960)"
                />
                <path
                  className="ml-m"
                  d="M615 590 C590 700 520 1000 465 1190 C540 1060 660 880 770 730 C810 680 850 665 860 740 C870 900 840 1080 875 1195 C960 1050 1090 850 1190 715 C1250 650 1320 670 1315 800 C1305 950 1295 1150 1330 1220 C1370 1260 1500 1180 1625 990"
                  fill="none"
                  stroke="#E5383B"
                  strokeWidth="95"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength="100"
                />
              </svg>
            </div>

            <div className="animate-bob-slow absolute -left-2 top-[14%] flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 text-[13px] font-bold text-[#071B4D] shadow-[0_18px_40px_rgba(0,0,0,0.28)]">
              <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#EEF3FF] font-extrabold text-[#1238A6]">
                N
              </span>
              <span>
                NABH
                <small className="block text-[11.5px] font-medium text-[#55607A]">
                  Accredited hospital
                </small>
              </span>
            </div>

            <div
              className="animate-bob-slow absolute -right-2 top-[44%] flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 text-[13px] font-bold text-[#071B4D] shadow-[0_18px_40px_rgba(0,0,0,0.28)]"
              style={{ animationDelay: "1.2s" }}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#EEF3FF] font-extrabold text-[#1238A6]">
                IDF
              </span>
              <span>
                Centre of Excellence
                <small className="block text-[11.5px] font-medium text-[#55607A]">
                  International Diabetes Federation
                </small>
              </span>
            </div>

            <div
              className="animate-bob-slow absolute bottom-[6%] left-[6%] flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 text-[13px] font-bold text-[#071B4D] shadow-[0_18px_40px_rgba(0,0,0,0.28)]"
              style={{ animationDelay: "2.2s" }}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#EEF3FF] font-extrabold text-[#1238A6]">
                10L+
              </span>
              <span>
                Patients
                <small className="block text-[11.5px] font-medium text-[#55607A]">
                  Trusted since 1991
                </small>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Stat Bar */}
      <div className="relative z-10 mx-auto -mt-12 max-w-[1240px] px-6">
        <div className="grid grid-cols-2 rounded-3xl bg-white shadow-[0_24px_60px_rgba(7,27,77,0.16)] md:grid-cols-5">
          {HERO_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`border-b border-[#E3E9F7] px-5 py-7 text-center md:border-b-0 ${
                idx < HERO_STATS.length - 1
                  ? "md:border-r md:border-[#E3E9F7]"
                  : ""
              }`}
            >
              <b className="font-serif-display block tabular-nums text-[40px] font-normal leading-none text-[#1238A6] sm:text-[44px]">
                {stat.value}
              </b>
              <span className="mt-2 block text-[13px] font-semibold text-[#55607A]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Gold Marquee */}
      <div
        className="mt-14 overflow-hidden whitespace-nowrap bg-[#C9A227] text-[#071B4D]"
        aria-hidden="true"
      >
        <div className="animate-marquee inline-flex py-4">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-12 px-6 text-[14.5px] font-extrabold uppercase tracking-[0.14em] after:h-2 after:w-2 after:rotate-45 after:bg-[#071B4D] after:content-['']"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Accreditations */}
      <section className="border-y border-[#E3E9F7] bg-[#F4F7FE] py-10">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-7 px-6 lg:grid-cols-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8A6D0F]">
              Accreditations
            </p>
            <h2 className="font-serif-display mt-2 text-[32px] leading-[1.15] text-[#071B4D]">
              Recognised for the standard of care.
            </h2>
          </div>

          <div className="flex items-center gap-4 rounded-[20px] border border-[#DCE5F8] bg-white p-5">
            <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#F2D675,#B8901C)] text-center text-[15px] font-extrabold leading-tight text-[#071B4D] shadow-[inset_0_0_0_3px_#fff,0_0_0_2px_#C9A227]">
              NABH
            </div>
            <div>
              <b className="block text-[16px] text-[#071B4D]">
                NABH Accredited
              </b>
              <p className="mt-1 text-[13.5px] leading-[1.45] text-[#55607A]">
                National Accreditation Board for Hospitals &amp; Healthcare
                Providers.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-[20px] border border-[#DCE5F8] bg-white p-5">
            <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#F2D675,#B8901C)] text-center text-[15px] font-extrabold leading-tight text-[#071B4D] shadow-[inset_0_0_0_3px_#fff,0_0_0_2px_#C9A227]">
              IDF
            </div>
            <div>
              <b className="block text-[16px] text-[#071B4D]">
                IDF Centre of Excellence
              </b>
              <p className="mt-1 text-[13.5px] leading-[1.45] text-[#55607A]">
                Recognised by the International Diabetes Federation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MEDICAL SPECIALTIES */}
      <MedicalSpecialtiesSection />

      {/* SPECIALISED DIABETES TECHNOLOGY */}
      {/* <section
        className="bg-[#071B4D] py-20 text-white lg:py-24"
        id="diabetes-technology"
      >
        <div className="mx-auto max-w-[1240px] px-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#E6C65C]">
            Technology
          </p>
          <h2 className="font-serif-display mt-2.5 mb-6 text-[36px] leading-[1.08] text-balance text-white lg:text-[48px]">
            Specialised Diabetes Technology
          </h2>

          <div className="flex flex-wrap gap-2.5">
            {["HbA1c", "CGM"].map((tag) => (
              <span
                key={tag}
                className="inline-flex min-h-[36px] items-center rounded-full border border-[#E6C65C]/50 px-4 text-[13px] font-bold uppercase tracking-[0.1em] text-[#E6C65C]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
            {TECH_ITEMS.map((item) => (
              <article
                key={item.index}
                className="rounded-[22px] border border-[#E6C65C]/30 bg-white/[0.05] p-7 transition-all hover:-translate-y-1.5 hover:border-[#E6C65C] hover:bg-white/10"
              >
                <span className="font-serif-display tabular-nums text-[40px] leading-none text-[#E6C65C]">
                  {item.index}
                </span>
                <h3 className="mt-4 text-[21px] font-bold leading-[1.3] text-white">
                  {item.title}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section> */}

      {/* LEADERSHIP */}
      <section
        className="bg-[#0B2466] py-20 text-white lg:py-24"
        id="leadership"
      >
        <div className="mx-auto max-w-[1240px] px-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#E6C65C]">
            Leadership
          </p>
          <h2 className="font-serif-display mt-2.5 mb-3.5 text-[36px] leading-[1.08] text-balance text-white lg:text-[48px]">
            The people steering Dr. Mohan&apos;s.
          </h2>
          <p className="max-w-[640px] text-[18px] leading-[1.6] text-[#C9D5F5]">
            Founded by Dr. V. Mohan and (Late) Dr. Rema Mohan, and led today by
            clinicians who still see patients every week.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {LEADERS.map((leader) => (
              <article
                key={leader.name}
                className="group overflow-hidden rounded-3xl border border-[#E6C65C]/28 bg-white/[0.05] transition-all hover:-translate-y-1.5 hover:border-[#E6C65C]"
              >
                <div className="relative h-[340px] w-full overflow-hidden bg-[#0F2E86]">
                  <ResilientImage
                    src={leader.image}
                    alt={leader.imageAlt}
                    fallbackLabel={leader.name}
                    fallbackInitials={leader.initials}
                    className="h-full w-full"
                    imgClassName="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071B4D]/80 to-transparent"
                    aria-hidden="true"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#E6C65C]">
                    {leader.role}
                  </span>
                  <h3 className="font-serif-display mt-2 mb-2 text-[28px] leading-tight text-white">
                    {leader.name}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-[#C9D5F5]">
                    {leader.bio}
                  </p>
                  <p className="mt-3 text-[12px] leading-[1.5] text-[#9FB1E3]">
                    {leader.credentials}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <blockquote className="mt-12 max-w-[860px] rounded-2xl border border-[#E6C65C]/25 bg-white/[0.04] p-7">
            <p className="font-serif-display text-[24px] leading-[1.35] text-white sm:text-[28px]">
              &ldquo;My dream is to have a diabetes complication free world. At
              Dr. Mohan&apos;s we strive to make people with diabetes live long
              and healthy lives despite the disorder.&rdquo;
            </p>
            <footer className="mt-4 text-[14px] font-bold text-[#E6C65C]">
              Dr. V. Mohan, Chairman
            </footer>
          </blockquote>
        </div>
      </section>

      {/* DR. MOHAN'S 360° CARE */}
      {/* <section className="bg-[#FAF5E9] py-20 lg:py-24" id="care-360">
        <div className="mx-auto max-w-[1240px] px-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8A6D0F]">
            Whole-person care
          </p>
          <h2 className="font-serif-display mt-2.5 mb-3.5 text-[36px] leading-[1.08] text-balance text-[#071B4D] lg:text-[48px]">
            Dr. Mohan&apos;s 360° Care
          </h2>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CARE_360_ITEMS.map((item, idx) => (
              <div
                key={item}
                className="flex min-h-[84px] items-center gap-4 rounded-2xl border border-[#E8CD83]/60 bg-white px-5 py-4 transition-all hover:-translate-y-1 hover:border-[#1238A6]"
              >
                <span className="font-mono-num text-[13px] font-bold text-[#C9A227]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-[16.5px] font-bold leading-[1.3] text-[#071B4D]">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* HEALTHCARE SERVICES */}
      <HealthcareServicesSection />

      {/* DOCTORS */}
      <section
        ref={doctorsRevealRef}
        className="bg-[#FCFBF8] py-16 sm:py-24 border-b border-[#E3E9F2]"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#123B8C] mb-2">
                76 Official Profiles · 130+ Doctors Team
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#15243B] tracking-tight">
                Dedicated Specialists Across Every Diabetes Discipline
              </h2>
            </div>
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#123B8C] text-white text-sm font-semibold hover:bg-[#09265F] transition-colors shrink-0"
            >
              <span>Browse All 76 Doctors</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDoctors.map((doc) => (
              <Link
                key={doc.slug}
                to={`/doctors/${doc.slug}`}
                data-reveal
                className="group bg-white rounded-2xl overflow-hidden border border-[#E3E9F2] hover:border-[#123B8C] transition-all flex flex-col"
              >
                <div className="aspect-[4/4] bg-[#EEF4FC] overflow-hidden">
                  <SafeImage
                    src={doc.image}
                    alt={`${doc.name} — ${doc.designation}`}
                    objectPosition="object-top"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#66758A] mb-1">
                      {doc.department || "Diabetology"}
                      {doc.experience ? ` · ${doc.experience} yrs` : ""}
                    </p>
                    <h3 className="text-lg font-bold text-[#15243B] group-hover:text-[#123B8C] transition-colors">
                      {doc.name}
                    </h3>
                    <p className="text-xs text-[#66758A] mt-1 line-clamp-2">
                      {doc.designation}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E3E9F2] flex items-center justify-between text-xs font-semibold text-[#123B8C]">
                    <span>View Profile</span>
                    <span className="h-0.5 w-6 bg-[#D6AD45] group-hover:w-10 transition-all" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CLINICS */}
      <section className="bg-[#F4F7FE] py-20 lg:py-24" id="clinics">
        <div className="mx-auto max-w-[1240px] px-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8A6D0F]">
            Our clinics
          </p>
          <h2 className="font-serif-display mt-2.5 mb-3.5 text-[36px] leading-[1.08] text-balance text-[#071B4D] lg:text-[48px]">
            52 centres in 8 states, close to home.
          </h2>
          <p className="max-w-[640px] text-[18px] leading-[1.6] text-[#4A5675]">
            Choose a state to see where you can walk in.
          </p>

          <div className="mt-11 grid grid-cols-1 gap-7 rounded-[28px] bg-white p-5 shadow-[0_24px_60px_rgba(7,27,77,0.08)] lg:grid-cols-[0.8fr_1.4fr]">
            <div className="flex flex-col gap-1.5">
              {REGIONS.map((region, idx) => {
                const isSelected = idx === activeRegion;
                return (
                  <button
                    key={region.name}
                    type="button"
                    onClick={() => setActiveRegion(idx)}
                    className={`flex min-h-[48px] w-full items-center justify-between rounded-[14px] px-4 py-3 text-left text-[15.5px] font-bold transition-colors ${
                      isSelected
                        ? "bg-[#1238A6] text-white"
                        : "bg-transparent text-[#243257] hover:bg-[#EEF3FF]"
                    }`}
                  >
                    <span>{region.name}</span>
                    <em className="text-[12.5px] not-italic opacity-80">
                      {region.cities.length}{" "}
                      {region.cities.length === 1 ? "centre" : "centres"}
                    </em>
                  </button>
                );
              })}
            </div>

            <div className="p-2 lg:p-5">
              <h3 className="font-serif-display text-[34px] text-[#071B4D]">
                {curRegion.name}
              </h3>
              <p className="mt-1.5 text-[14.5px] text-[#55607A]">
                {curRegion.note}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                {curRegion.cities.map((city) => (
                  <a
                    key={city}
                    href={curRegion.href}
                    className="flex min-h-[48px] items-center gap-2.5 rounded-[14px] border border-[#DCE5F8] px-4 py-3 text-[14.5px] font-semibold text-[#243257] transition-colors before:h-2 before:w-2 before:shrink-0 before:rotate-45 before:bg-[#C9A227] before:content-[''] hover:border-[#1238A6] hover:bg-[#EEF3FF]"
                  >
                    {city}
                  </a>
                ))}
              </div>

              <div className="mt-7">
                <a
                  href="https://drmohans.com/our-diabetes-centers"
                  className="inline-flex min-h-[48px] shrink-0 items-center whitespace-nowrap rounded-full border-2 border-[#1238A6] px-7 text-[15px] font-bold text-[#1238A6] transition-all hover:-translate-y-0.5 hover:bg-[#1238A6] hover:text-white"
                >
                  View all locations
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-20 lg:py-24" id="about">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8A6D0F]">
              About us
            </p>
            <h2 className="font-serif-display mt-2.5 mb-4 text-[36px] leading-[1.08] text-balance text-[#071B4D] lg:text-[48px]">
              One of Asia&apos;s largest diabetes care networks.
            </h2>
            <p className="max-w-[640px] text-[18px] leading-[1.6] text-[#4A5675]">
              For over 35 years our directors have combined clinical care,
              research and public health work. Patients come to us for a better
              sugar number, and leave with a plan for their eyes, feet, heart
              and kidneys too.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {ABOUT_PILLARS.map((pillar) => (
                <a
                  key={pillar.label}
                  href={pillar.href}
                  className="flex min-h-[56px] items-center justify-between rounded-2xl bg-[#F4F7FE] px-5 py-4 font-bold text-[#071B4D] transition-colors hover:bg-[#1238A6] hover:text-white"
                >
                  <span>{pillar.label}</span>
                  <span className="text-[#C9A227]" aria-hidden="true">
                    →
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[520px] overflow-hidden rounded-[28px] shadow-[0_20px_50px_rgba(7,27,77,0.12)]">
            <ResilientImage
              src={CAMPUS_IMAGE.src}
              alt={CAMPUS_IMAGE.alt}
              fallbackLabel={CAMPUS_IMAGE.label}
              className="h-full w-full"
              imgClassName="object-cover object-center"
              overlayGradient
            />
            <span className="absolute bottom-4 left-4 rounded-lg bg-[#071B4D]/85 px-3.5 py-1.5 text-xs font-bold text-[#E6C65C]">
              {CAMPUS_IMAGE.label}
            </span>
          </div>
        </div>
      </section>

      {/* KNOWLEDGE CENTRE: Recipes / Education / Fitness */}
      <section className="bg-[#071B4D] py-20 lg:py-24" id="knowledge-centre">
        <div className="mx-auto max-w-[1240px] px-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8A6D0F]">
            Clinical care network
          </p>
          <h2 className="font-serif-display mt-2.5 mb-3.5 text-[36px] leading-[1.08] text-balance text-[#fff] lg:text-[48px]">
            Knowledge Centre
          </h2>

          {/* Tabs */}
          <div
            className="mt-7 flex flex-wrap gap-2.5"
            role="tablist"
            aria-label="Knowledge Centre sections"
          >
            {KC_TABS.map((tab) => {
              const isActive = kcTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`kc-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`kc-panel-${tab.id}`}
                  onClick={() => setKcTab(tab.id)}
                  className={`inline-flex min-h-[48px] shrink-0 items-center whitespace-nowrap rounded-full border-2 px-6 text-[15px] font-bold transition-colors ${
                    isActive
                      ? "border-[#1238A6] bg-[#1238A6] text-white"
                      : "border-[#CBD7F4] bg-white text-[#1238A6] hover:bg-[#EEF3FF]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Panel 1: Health Recipes */}
          {kcTab === "recipes" && (
            <div
              id="kc-panel-recipes"
              role="tabpanel"
              aria-labelledby="kc-tab-recipes"
              className="mt-9"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2.5">
                  {RECIPE_CATEGORIES.map((cat) => {
                    const isActive = recipeCat === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setRecipeCat(cat)}
                        className={`inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-full border-[1.5px] px-5 text-[14px] font-bold transition-colors ${
                          isActive
                            ? "border-[#1238A6] bg-[#1238A6] text-white"
                            : "border-[#CBD7F4] bg-white text-[#1238A6] hover:bg-[#EEF3FF]"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
                <a
                  href="https://drmohans.com/blog/"
                  className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap text-[15px] font-bold text-[#fff] hover:underline"
                >
                  All recipes →
                </a>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {filteredRecipes.map((recipe) => (
                  <article
                    key={recipe.name}
                    className="overflow-hidden rounded-[22px] border border-[#E3E9F7] bg-white transition-all hover:-translate-y-1.5 hover:shadow-[0_22px_44px_rgba(7,27,77,0.14)]"
                  >
                    <div className="h-[190px] w-full">
                      <ResilientImage
                        src={recipe.image}
                        alt={recipe.alt}
                        fallbackLabel={recipe.name}
                        className="h-full w-full"
                        imgClassName="object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="text-[17px] font-bold leading-[1.3] text-[#071B4D]">
                        {recipe.name}
                      </h4>
                      <div className="mt-2.5 flex items-center gap-2 text-[12.5px] font-semibold text-[#55607A]">
                        <span className="text-[#1238A6]">
                          {recipe.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{recipe.time}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#8A6D0F]">{recipe.tag}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Panel 2: Education & Doctor Talks */}
          {kcTab === "education" && (
            <div
              id="kc-panel-education"
              role="tabpanel"
              aria-labelledby="kc-tab-education"
              className="mt-9"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2.5">
                  {HUB_CATEGORIES.map((cat) => {
                    const isActive = hubCat === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setHubCat(cat)}
                        className={`inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-full border-[1.5px] px-5 text-[14px] font-bold transition-colors ${
                          isActive
                            ? "border-[#1238A6] bg-[#1238A6] text-white"
                            : "border-[#CBD7F4] bg-white text-[#1238A6] hover:bg-[#EEF3FF]"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
                <a
                  href="https://drmohans.com/blog/"
                  className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap text-[15px] font-bold text-[#fff] hover:underline"
                >
                  Visit the blog →
                </a>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
                {filteredPosts.map((post) => (
                  <a
                    key={post.title}
                    href="https://drmohans.com/blog/"
                    className="flex flex-col overflow-hidden rounded-[22px] border border-[#E3E9F7] bg-white transition-all hover:-translate-y-1.5 hover:shadow-[0_22px_44px_rgba(7,27,77,0.12)]"
                  >
                    <div className="h-[200px] w-full">
                      <ResilientImage
                        src={post.image}
                        alt={post.alt}
                        fallbackLabel={post.category}
                        className="h-full w-full"
                        imgClassName="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-2.5 p-6">
                      <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#1238A6]">
                        {post.category}
                      </span>
                      <h4 className="font-serif-display text-[23px] font-normal leading-[1.2] text-[#071B4D]">
                        {post.title}
                      </h4>
                      <p className="text-[14.5px] leading-[1.6] text-[#4A5675]">
                        {post.summary}
                      </p>
                      <span className="mt-auto pt-2 text-[14px] font-extrabold text-[#1238A6]">
                        Read article →
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Panel 3: Fitness Videos */}
          {kcTab === "fitness" && (
            <div
              id="kc-panel-fitness"
              role="tabpanel"
              aria-labelledby="kc-tab-fitness"
              className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr]"
            >
              <div className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[26px] text-white">
                <ResilientImage
                  src={curVid.image}
                  alt={curVid.alt}
                  fallbackLabel={curVid.title}
                  className="absolute inset-0 h-full w-full"
                  imgClassName="object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071B4D]/95 via-[#071B4D]/55 to-transparent"
                  aria-hidden="true"
                />
                <div className="relative z-10 p-7 sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E6C65C]">
                    {curVid.level} · {curVid.duration}
                  </p>
                  <h3 className="font-serif-display mt-2 mb-2.5 text-[30px] leading-[1.1] sm:text-[36px]">
                    {curVid.title}
                  </h3>
                  <p className="max-w-[520px] leading-[1.6] text-[#C9D5F5]">
                    {curVid.description}
                  </p>
                  <a
                    href="https://www.youtube.com/channel/UC6BJrjTVCIMniKYU175QClw"
                    className="mt-4 inline-flex min-h-[50px] shrink-0 items-center gap-3 whitespace-nowrap rounded-full bg-white pl-2 pr-6 font-extrabold text-[#071B4D] transition-transform hover:scale-[1.03]"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C9A227]">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        aria-hidden="true"
                      >
                        <path d="M3 1.5 L12 7 L3 12.5 Z" fill="#071B4D" />
                      </svg>
                    </span>
                    Watch on YouTube
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {EXERCISE_VIDEOS.map((vid, idx) => {
                  const isSelected = idx === activeVid;
                  return (
                    <button
                      key={vid.title}
                      type="button"
                      onClick={() => setActiveVid(idx)}
                      className={`flex w-full items-center gap-4 rounded-[18px] border p-3.5 text-left transition-all ${
                        isSelected
                          ? "border-[#1238A6] bg-[#1238A6] text-white"
                          : "border-[#DCE5F8] bg-white text-[#071B4D] hover:border-[#1238A6]"
                      }`}
                    >
                      <div className="relative h-[72px] w-[104px] shrink-0 overflow-hidden rounded-xl">
                        <ResilientImage
                          src={vid.image}
                          alt={vid.alt}
                          fallbackLabel={vid.title}
                          className="h-full w-full"
                          imgClassName="object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-[#071B4D]/35">
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 14 14"
                            aria-hidden="true"
                          >
                            <path d="M3 1.5 L12 7 L3 12.5 Z" fill="#E6C65C" />
                          </svg>
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <b className="block text-[15.5px] leading-[1.3]">
                          {vid.title}
                        </b>
                        <small className="mt-1 block text-[12.5px] opacity-80">
                          {vid.level} · {vid.duration}
                        </small>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* AWARDS */}
      <section
        className="bg-gradient-to-b from-[#0F2E86] to-[#071B4D] py-20 text-white lg:py-24"
        id="awards"
      >
        <div className="mx-auto max-w-[1240px] px-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#E6C65C]">
            Awards &amp; accolades
          </p>
          <h2 className="font-serif-display mt-2.5 mb-3.5 text-[36px] leading-[1.08] text-balance text-white lg:text-[48px]">
            Honours earned in three decades.
          </h2>
          <p className="max-w-[640px] text-[18px] leading-[1.6] text-[#C9D5F5]">
            A selection of national and international recognition for our
            founders, clinicians and centres.
          </p>

          <div className="mt-11 grid grid-cols-1 gap-5 md:grid-cols-3">
            {AWARDS.map((award) => (
              <div
                key={award.title}
                className="rounded-[22px] border border-[#E6C65C]/35 bg-white/[0.05] p-7 transition-all hover:-translate-y-1.5 hover:bg-white/10"
              >
                <div className="font-serif-display tabular-nums text-[44px] leading-none text-[#E6C65C]">
                  {award.year}
                </div>
                <h4 className="mt-3.5 mb-1.5 text-[19px] font-bold leading-[1.3]">
                  {award.title}
                </h4>
                <p className="text-[13.5px] leading-[1.55] text-[#C9D5F5]">
                  {award.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-white py-16 sm:py-24 border-b border-[#E3E9F2]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D6AD45] mb-2">
                Real Patient Voices
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#15243B] tracking-tight">
                Trusted By Generations of Families
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous patient testimonial"
                onClick={() =>
                  setTestimonialIdx(
                    (i) =>
                      (i - 1 + ABOUT_DATA.testimonials.length) %
                      ABOUT_DATA.testimonials.length,
                  )
                }
                className="p-2.5 rounded-xl border border-[#E3E9F2] text-[#15243B] hover:border-[#123B8C] hover:bg-[#EEF4FC]"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={
                  carouselPaused
                    ? "Resume testimonial rotation"
                    : "Pause testimonial rotation"
                }
                onClick={() => setCarouselPaused((p) => !p)}
                className="p-2.5 rounded-xl border border-[#E3E9F2] text-[#15243B] hover:border-[#123B8C] hover:bg-[#EEF4FC]"
              >
                {carouselPaused ? (
                  <Play className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Pause className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                aria-label="Next patient testimonial"
                onClick={() =>
                  setTestimonialIdx(
                    (i) => (i + 1) % ABOUT_DATA.testimonials.length,
                  )
                }
                className="p-2.5 rounded-xl border border-[#E3E9F2] text-[#15243B] hover:border-[#123B8C] hover:bg-[#EEF4FC]"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            onMouseEnter={() => setCarouselPaused(true)}
            onMouseLeave={() => setCarouselPaused(false)}
            onFocus={() => setCarouselPaused(true)}
            onBlur={() => setCarouselPaused(false)}
            role="region"
            aria-roledescription="carousel"
            aria-label="Patient testimonials"
            className="bg-[#FAF5E9] rounded-2xl p-8 sm:p-12 border border-[#E8CD83]/50"
          >
            <div ref={testimonialCardRef} aria-live="polite">
              <span
                className="text-5xl font-serif text-[#D6AD45] leading-none block mb-4"
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <p className="text-lg sm:text-2xl font-medium text-[#15243B] leading-relaxed">
                {currentTestimonial.quote}
              </p>
              <div className="mt-8 pt-6 border-t border-[#E8CD83]/40 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-base font-bold text-[#09265F]">
                    {currentTestimonial.name}
                  </p>
                  <p className="text-xs text-[#66758A]">
                    Verified Patient · {currentTestimonial.location}
                  </p>
                </div>
                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label="Select testimonial"
                >
                  {ABOUT_DATA.testimonials.map((t, idx) => (
                    <button
                      key={t.name}
                      type="button"
                      role="tab"
                      aria-selected={idx === testimonialIdx}
                      aria-label={`View testimonial by ${t.name}`}
                      onClick={() => setTestimonialIdx(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === testimonialIdx
                          ? "w-7 bg-[#123B8C]"
                          : "w-2 bg-[#123B8C]/25 hover:bg-[#123B8C]/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* APPOINTMENT BOOKING & 24/7 HELPLINE */}
      <section className="bg-[#EEF4FC] py-16 sm:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#123B8C]">
              Book Your Visit
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#15243B] tracking-tight">
              Schedule Your Diabetes Consultation or Lab Package
            </h2>
            <p className="text-sm sm:text-base text-[#66758A] leading-relaxed">
              Choose any of our 52 centres across 8 states, select your
              preferred specialist or department, and receive immediate
              confirmation.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3.5 bg-white p-4 rounded-xl border border-[#E3E9F2]">
                <Phone
                  className="w-5 h-5 text-[#123B8C] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#66758A]">
                    24/7 Patient Helpline
                  </p>
                  <a
                    href={SITE_CONFIG.helplineHref}
                    className="text-base font-bold text-[#09265F] font-mono-num hover:underline"
                  >
                    {SITE_CONFIG.helpline}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5 bg-white p-4 rounded-xl border border-[#E3E9F2]">
                <Clock
                  className="w-5 h-5 text-[#123B8C] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#66758A]">
                    Head Office · Gopalapuram, Chennai
                  </p>
                  <p className="text-sm font-medium text-[#15243B] mt-0.5">
                    {SITE_CONFIG.headOfficeAddress}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5 bg-white p-4 rounded-xl border border-[#E3E9F2]">
                <Activity
                  className="w-5 h-5 text-[#D6AD45] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#66758A]">
                    Online Enrollment &amp; Portal
                  </p>
                  <a
                    href={SITE_CONFIG.bookingPortalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-semibold text-[#123B8C] hover:underline"
                  >
                    drmohansdiabetes.co.in/enroll ↗
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AppointmentForm />
          </div>
        </div>
      </section>
    </div>
  );
};
