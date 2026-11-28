import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Award,
  ChevronDown,
  ExternalLink,
  Heart,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";
import { ABOUT_DATA } from "../data/about";
import { SITE_CONFIG } from "../data/siteConfig";
import { useRevealGroup } from "../animations/hooks";
import { PageHero } from "../components/PageHero";
import { SafeImage } from "../components/SafeImage";
import { SeoHead } from "../components/SeoHead";

export const AboutOverviewPage: React.FC = () => {
  const revealRef = useRevealGroup([]);

  return (
    <div ref={revealRef}>
      <SeoHead
        title="About Us"
        description="Founded on the vision of a diabetes complication-free world, Dr. Mohan's Diabetes Specialities Centre serves over 10 lakh registered patients across 52 centres."
        path="/about-us"
      />
      <PageHero
        kicker="Who We Are"
        title="35+ Years of Clinical Excellence & Compassion"
        subtitle="Founded by Dr. V. Mohan and Late Dr. Rema Mohan, Dr. Mohan's Diabetes Specialities Centre is a WHO Collaborating Centre and IDF Centre of Excellence serving over 10,00,000 patients across India."
        breadcrumbs={[{ label: "About Us" }]}
        image={SITE_CONFIG.heroImages.researchCampus}
        imagePosition="object-[center_65%]"
        ctaLabel="Meet Our Directors"
        ctaPath="/about-us/directors"
      />

      <section className="py-16 bg-[#FCFBF8]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SITE_CONFIG.aboutSubmenu.slice(1).map((item) => (
              <Link
                key={item.path}
                to={item.path}
                data-reveal
                className="bg-white rounded-2xl p-6 border border-[#E3E9F2] hover:border-[#123B8C] transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="h-0.5 w-10 bg-[#D6AD45] block mb-4" />
                  <h2 className="text-lg font-bold text-[#15243B]">
                    {item.label}
                  </h2>
                </div>
                <span className="mt-4 text-xs font-semibold text-[#123B8C]">
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export const DirectorsPage: React.FC = () => {
  const revealRef = useRevealGroup([]);
  return (
    <div ref={revealRef}>
      <SeoHead
        title="Board of Directors"
        description="Meet the visionary directors guiding Dr. Mohan's Diabetes Specialities Centre: Dr. V. Mohan, Dr. Ranjit Unnikrishnan, and Dr. R. M. Anjana."
        path="/about-us/directors"
      />
      <PageHero
        kicker="Institutional Leadership"
        title="Meet Our Esteemed Directors"
        subtitle={ABOUT_DATA.directorsIntro}
        breadcrumbs={[
          { label: "About Us", path: "/about-us" },
          { label: "Directors" },
        ]}
        image="https://drmohans.com/static/3658898f1354c31575a85926ba850fb5/e6064/Untitled-Design-scaled.webp"
      />
      <section className="py-16 sm:py-20 bg-[#FCFBF8]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {ABOUT_DATA.directors.map((dir) => (
            <div
              key={dir.slug}
              data-reveal
              className="bg-white rounded-2xl overflow-hidden border border-[#E3E9F2] flex flex-col"
            >
              <div className="aspect-[4/4] bg-[#EEF4FC] overflow-hidden">
                <SafeImage
                  src={dir.image}
                  alt={dir.name}
                  objectPosition="object-top"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D6AD45]">
                    {dir.position}
                  </p>
                  <h2 className="text-2xl font-bold text-[#15243B] mt-1">
                    {dir.name}
                  </h2>
                  <p className="text-xs text-[#66758A] mt-3 leading-relaxed">
                    {dir.degree}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E3E9F2] flex items-center justify-between">
                  <Link
                    to={`/doctors/${dir.slug}`}
                    className="text-sm font-semibold text-[#123B8C] hover:underline"
                  >
                    View Full Profile →
                  </Link>
                  <Link
                    to={`/book-appointment?doctor=${dir.slug}`}
                    className="text-xs font-semibold px-3.5 py-2 rounded-lg bg-[#FAF5E9] text-[#09265F] hover:bg-[#F4E6BE]"
                  >
                    Book Consult
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export const GrowthStoryPage: React.FC = () => {
  const eras = Array.from(new Set(ABOUT_DATA.milestones.map((m) => m.era)));
  const [selectedEra, setSelectedEra] = useState<string>("All");
  const revealRef = useRevealGroup([selectedEra]);

  const visibleMilestones =
    selectedEra === "All"
      ? ABOUT_DATA.milestones
      : ABOUT_DATA.milestones.filter((m) => m.era === selectedEra);

  return (
    <div ref={revealRef}>
      <SeoHead
        title="Our Growth Story (1991 – Present)"
        description="Explore the milestones of Dr. Mohan's Diabetes Specialities Centre from its 1991 inauguration in Chennai to 52 centres across India."
        path="/about-us/growth-story"
      />
      <PageHero
        kicker="Institutional Heritage"
        title="Our Growth Story"
        subtitle={ABOUT_DATA.growthIntro.lead}
        breadcrumbs={[
          { label: "About Us", path: "/about-us" },
          { label: "Growth Story" },
        ]}
        image="https://drmohans.com/static/25b17357435f503209f8496606aa49a4/e6064/our-story.webp"
      />

      <section className="py-16 bg-[#FCFBF8]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-12">
          {/* Era Filter Tabs */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter timeline by era"
          >
            {["All", ...eras].map((era) => (
              <button
                key={era}
                type="button"
                role="tab"
                aria-selected={selectedEra === era}
                onClick={() => setSelectedEra(era)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  selectedEra === era
                    ? "bg-[#123B8C] text-white"
                    : "bg-white border border-[#E3E9F2] text-[#15243B] hover:border-[#123B8C]"
                }`}
              >
                {era}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-4">
              {visibleMilestones.map((m, idx) => (
                <div
                  key={`${m.year}-${m.month}-${idx}`}
                  data-reveal
                  className="bg-white rounded-2xl p-6 border border-[#E3E9F2]"
                >
                  <p className="text-xs font-mono-num font-bold text-[#D6AD45] mb-1">
                    {m.month} {m.year} · {m.era}
                  </p>
                  <p className="text-sm sm:text-base text-[#15243B] leading-relaxed">
                    {m.content}
                  </p>
                </div>
              ))}
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#09265F] text-white rounded-2xl p-6 sm:p-7">
                <h2 className="text-xl font-bold text-[#F7D978] mb-4">
                  Pioneering Firsts at Dr. Mohan&apos;s
                </h2>
                <ul className="space-y-3 text-sm text-white/85">
                  {ABOUT_DATA.firstsAtDrMohans.map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <ShieldCheck
                        className="w-4 h-4 text-[#E8CD83] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};

export const HomagePage: React.FC = () => {
  const revealRef = useRevealGroup([]);
  return (
    <div ref={revealRef}>
      <SeoHead
        title="Homage to Our Founders"
        description="A tribute to the memory of Late Prof. M. Viswanathan and Late Dr. Rema Mohan."
        path="/about-us/homage"
      />
      <PageHero
        kicker="In Loving Memory"
        title="Homage"
        subtitle={ABOUT_DATA.homageTitle}
        breadcrumbs={[
          { label: "About Us", path: "/about-us" },
          { label: "Homage" },
        ]}
        image="https://drmohans.com/static/305c89cfdcc3389c1995b4432ceef526/377d9/homage-banner.webp"
      />
      <section className="py-16 sm:py-20 bg-[#FAF5E9]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          {ABOUT_DATA.homageProfiles.map((p) => (
            <div
              key={p.name}
              data-reveal
              className="bg-white rounded-2xl p-8 border border-[#E8CD83]/60 text-center flex flex-col items-center"
            >
              <div className="w-44 h-44 rounded-full overflow-hidden border-4 border-[#F4E6BE] mb-6">
                <SafeImage
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs font-mono-num font-bold text-[#D6AD45] mb-1">
                {p.year}
              </p>
              <h2 className="text-xl font-bold text-[#15243B] whitespace-pre-line">
                {p.name}
              </h2>
              <p className="text-sm text-[#66758A] mt-3 whitespace-pre-line leading-relaxed">
                {p.position}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export const VisionMissionPage: React.FC = () => {
  const revealRef = useRevealGroup([]);
  return (
    <div ref={revealRef}>
      <SeoHead
        title="Vision, Mission & Core Value"
        description="World-class care for diabetes and related disorders at reasonable cost."
        path="/about-us/vision-mission"
      />
      <PageHero
        kicker="Who We Are"
        title="Our Vision, Mission & Values"
        subtitle={`Core Value: “${ABOUT_DATA.coreValue}”`}
        breadcrumbs={[
          { label: "About Us", path: "/about-us" },
          { label: "Vision & Mission" },
        ]}
      />
      <section className="py-16 sm:py-20 bg-[#FCFBF8]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            data-reveal
            className="bg-white rounded-2xl p-8 border border-[#E3E9F2]"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D6AD45] mb-3">
              Our Vision
            </p>
            <div className="space-y-5">
              {ABOUT_DATA.vision.map((v, i) => (
                <div key={i} className="flex items-start gap-4">
                  <span className="font-mono-num text-lg font-bold text-[#123B8C]">
                    0{i + 1}
                  </span>
                  <p className="text-sm sm:text-base text-[#15243B] leading-relaxed">
                    {v}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div data-reveal className="bg-[#09265F] text-white rounded-2xl p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E8CD83] mb-3">
              Our Mission
            </p>
            <div className="space-y-5">
              {ABOUT_DATA.mission.map((m, i) => (
                <div key={i} className="flex items-start gap-4">
                  <span className="font-mono-num text-lg font-bold text-[#E8CD83]">
                    0{i + 1}
                  </span>
                  <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                    {m}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-white/15">
              <p className="text-xs uppercase tracking-wider text-[#E8CD83]">
                Core Value
              </p>
              <p className="text-lg font-semibold mt-1">
                &ldquo;{ABOUT_DATA.coreValue}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export const AwardsPage: React.FC = () => {
  const revealRef = useRevealGroup([]);
  return (
    <div ref={revealRef}>
      <SeoHead
        title="Awards & Recognition"
        description={ABOUT_DATA.awardsHeadline}
        path="/awards-recognition"
      />
      <PageHero
        kicker="National & Global Recognition"
        title="Awards & Recognition"
        subtitle={ABOUT_DATA.awardsHeadline}
        breadcrumbs={[
          { label: "About Us", path: "/about-us" },
          { label: "Awards & Recognition" },
        ]}
        image="https://drmohans.com/static/94af97eff1191b6f7d9a62372b3b4ca0/0d292/awards-recognition.webp"
      />
      <section className="py-16 sm:py-20 bg-[#FCFBF8]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ABOUT_DATA.awards.map((yearGroup) => (
            <div
              key={yearGroup.year}
              data-reveal
              className="bg-white rounded-2xl p-6 border border-[#E3E9F2] space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#E3E9F2]">
                <span className="text-2xl font-extrabold font-mono-num text-[#123B8C]">
                  {yearGroup.year}
                </span>
                <Trophy className="w-5 h-5 text-[#D6AD45]" aria-hidden="true" />
              </div>
              <div className="space-y-4">
                {yearGroup.items.map((aw, idx) => (
                  <div key={idx}>
                    <h2 className="text-base font-bold text-[#15243B]">
                      {aw.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#66758A] mt-1 leading-relaxed">
                      {aw.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export const ThandavPage: React.FC = () => (
  <div>
    <SeoHead
      title="THANDAV Youth Awareness Initiative"
      description={ABOUT_DATA.thandav.description}
      path="/thandav"
    />
    <PageHero
      kicker="Public Health Movement"
      title={ABOUT_DATA.thandav.title}
      subtitle={ABOUT_DATA.thandav.description}
      breadcrumbs={[
        { label: "About Us", path: "/about-us" },
        { label: "THANDAV" },
      ]}
      image={ABOUT_DATA.thandav.banner}
    />
    <section className="py-16 bg-[#FCFBF8]">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl p-8 sm:p-10 border border-[#E3E9F2] space-y-5">
          <Sparkles className="w-7 h-7 text-[#D6AD45]" aria-hidden="true" />
          <h2 className="text-2xl font-bold text-[#15243B]">
            Taking Health & Awareness on Nutrition and Diabetes to Adolescents &
            Youth
          </h2>
          <p className="text-base text-[#66758A] leading-relaxed">
            {ABOUT_DATA.thandav.description}
          </p>
          <div className="pt-2 flex flex-wrap gap-4">
            <a
              href={ABOUT_DATA.thandav.externalUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#123B8C] text-white text-sm font-semibold hover:bg-[#09265F]"
            >
              <span>Visit Official THANDAV Portal</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link
              to="/idrs-calculator"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#E3E9F2] text-sm font-semibold text-[#15243B] hover:border-[#123B8C]"
            >
              Check Diabetes Risk Score (IDRS)
            </Link>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export const FaqsPage: React.FC = () => {
  const [openKey, setOpenKey] = useState<string>("0-0");

  return (
    <div>
      <SeoHead
        title="Diabetes FAQs"
        description="Answers to frequently asked questions on diabetes diagnosis, HbA1c testing, lifestyle, and treatments at Dr. Mohan's Diabetes Specialities Centre."
        path="/faqs"
      />
      <PageHero
        kicker="Patient Knowledge Base"
        title="Frequently Asked Questions"
        subtitle="Evidence-based answers on diabetes types, diagnostics, nutrition, and long-term management."
        breadcrumbs={[
          { label: "About Us", path: "/about-us" },
          { label: "FAQs" },
        ]}
        image="https://drmohans.com/static/34b31d16afba49a448e67267cca3dedf/c9a52/terms-conditions.webp"
      />
      <section className="py-16 bg-[#FCFBF8]">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 space-y-10">
          {ABOUT_DATA.faqs.map((cat, ci) => (
            <div key={cat.category}>
              <h2 className="text-xl font-bold text-[#123B8C] mb-4 pb-2 border-b border-[#E3E9F2]">
                {cat.category}
              </h2>
              <div className="space-y-3">
                {cat.items.map((item, qi) => {
                  const k = `${ci}-${qi}`;
                  const isOpen = openKey === k;
                  return (
                    <div
                      key={k}
                      className="bg-white rounded-xl border border-[#E3E9F2] overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenKey(isOpen ? "" : k)}
                        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-[#15243B] hover:bg-[#EEF4FC]/40"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#123B8C] shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 text-sm text-[#66758A] leading-relaxed whitespace-pre-line border-t border-[#E3E9F2] pt-3">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export const TestimonialsPage: React.FC = () => {
  const revealRef = useRevealGroup([]);
  return (
    <div ref={revealRef}>
      <SeoHead
        title="Patient Testimonials"
        description="Read verified stories from patients and families cared for at Dr. Mohan's Diabetes Specialities Centre."
        path="/testimonials"
      />
      <PageHero
        kicker="Patient Stories"
        title="Why People Trust Dr. Mohan's"
        subtitle="Embark on a journey of healthcare excellence through the lived experiences of patients cared for across decades."
        breadcrumbs={[
          { label: "About Us", path: "/about-us" },
          { label: "Testimonials" },
        ]}
        image="https://drmohans.com/static/0c388b1d01621c338d12631636b7a5fd/475c5/testimonials.webp"
      />
      <section className="py-16 bg-[#FCFBF8]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ABOUT_DATA.testimonials.map((t) => (
            <div
              key={t.name}
              data-reveal
              className="bg-white rounded-2xl p-7 border border-[#E3E9F2] flex flex-col justify-between"
            >
              <div>
                <Heart
                  className="w-5 h-5 text-[#D6AD45] mb-4"
                  aria-hidden="true"
                />
                <p className="text-sm sm:text-base text-[#15243B] leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E3E9F2]">
                <p className="text-sm font-bold text-[#09265F]">{t.name}</p>
                <p className="text-xs text-[#66758A]">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
