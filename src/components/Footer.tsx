import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../animations/gsapSetup';
import { SITE_CONFIG } from '../data/siteConfig';
import { CENTRE_STATES } from '../data/centres';

export const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const line = footerRef.current?.querySelector('[data-footer-gold-line]');
      const cols = footerRef.current?.querySelectorAll('[data-footer-col]');
      if (line) {
        gsap.from(line, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 85%',
            once: true,
          },
        });
      }
      if (cols?.length) {
        gsap.from(cols, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      }
    },
    { scope: footerRef }
  );

  return (
    <footer ref={footerRef} className="royal-deep-bg text-white pt-14 pb-10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        {/* Top CTA Band */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E8CD83] mb-2">
              Committed to a Diabetes Complication-Free World
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Schedule Your Consultation Across 52 Specialised Centres
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/book-appointment"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D6AD45] text-[#09265F] font-semibold text-sm hover:bg-[#E8CD83] transition-colors"
            >
              <span>Book an Appointment</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={SITE_CONFIG.helplineHref}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-white/25 text-white text-sm font-medium hover:bg-white/10 transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#E8CD83]" aria-hidden="true" />
              <span>{SITE_CONFIG.helpline} (24/7)</span>
            </a>
          </div>
        </div>

        {/* Gold Divider Line */}
        <div
          data-footer-gold-line
          className="h-px w-full bg-gradient-to-r from-[#D6AD45] via-[#E8CD83]/60 to-transparent mb-12"
        />

        {/* Multi-column Institutional Sitemap */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div data-footer-col className="lg:col-span-4 space-y-5">
            <div className="inline-block bg-white rounded-xl px-3.5 py-2">
              <img
                src={SITE_CONFIG.logoUrl}
                alt="Dr. Mohan's Diabetes Specialities Centre"
                className="h-10 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              World Health Organization (WHO) Collaborating Centre for Noncommunicable Diseases Prevention & Control and International Diabetes Federation (IDF) Centre of Excellence.
            </p>
            <div className="space-y-2.5 text-sm text-white/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E8CD83] shrink-0 mt-1" aria-hidden="true" />
                <span>{SITE_CONFIG.headOfficeAddress}</span>
              </p>
              <p className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#E8CD83] shrink-0" aria-hidden="true" />
                <a href={SITE_CONFIG.helplineHref} className="hover:text-[#F7D978]">
                  {SITE_CONFIG.helpline}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E8CD83] shrink-0" aria-hidden="true" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-[#F7D978]">
                  {SITE_CONFIG.email}
                </a>
              </p>
            </div>
          </div>

          <div data-footer-col className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#E8CD83]">
              Institution
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link to="/about-us" className="hover:text-white">About Us</Link></li>
              <li><Link to="/about-us/directors" className="hover:text-white">Board of Directors</Link></li>
              <li><Link to="/about-us/growth-story" className="hover:text-white">Growth Story</Link></li>
              <li><Link to="/about-us/homage" className="hover:text-white">Homage</Link></li>
              <li><Link to="/awards-recognition" className="hover:text-white">Awards & Recognition</Link></li>
              <li><Link to="/thandav" className="hover:text-white">THANDAV</Link></li>
              <li><Link to="/research" className="hover:text-white">Research (MDRF)</Link></li>
              <li><Link to="/education" className="hover:text-white">Education Academy</Link></li>
              <li><Link to="/charity" className="hover:text-white">DIRECT Charity</Link></li>
            </ul>
          </div>

          <div data-footer-col className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#E8CD83]">
              Patient Care
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link to="/precision-diabetes" className="hover:text-white">Precision Diabetes</Link></li>
              <li><Link to="/patient-care/eye-care" className="hover:text-white">Eye Care & Retina</Link></li>
              <li><Link to="/patient-care/foot-care" className="hover:text-white">Diabetic Foot Care</Link></li>
              <li><Link to="/patient-care/diabetes-cardiac-care" className="hover:text-white">Cardiac Care</Link></li>
              <li><Link to="/patient-care/kidney-care" className="hover:text-white">Kidney Care</Link></li>
              <li><Link to="/patient-care/ip-facility" className="hover:text-white">75-Bed IP Facility</Link></li>
              <li><Link to="/surgeries" className="hover:text-white">Surgical Services</Link></li>
              <li><Link to="/home-care" className="hover:text-white">Home Care</Link></li>
              <li><Link to="/health-package" className="hover:text-white">Health Packages</Link></li>
            </ul>
          </div>

          <div data-footer-col className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#E8CD83]">
              Locate Our Clinics
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              {CENTRE_STATES.map((st) => (
                <li key={st.slug}>
                  <Link
                    to={`/our-diabetes-centers?state=${encodeURIComponent(st.state)}`}
                    className="hover:text-white"
                  >
                    {st.state} ({st.centres.length})
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/doctors" className="text-[#E8CD83] hover:underline font-medium">
                  Find a Specialist →
                </Link>
              </li>
            </ul>
          </div>

          <div data-footer-col className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#E8CD83]">
              Tools & Support
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link to="/idrs-calculator" className="hover:text-white">IDRS Risk Calculator</Link></li>
              <li><Link to="/bmi-calculator" className="hover:text-white">BMI Calculator</Link></li>
              <li><Link to="/international-patients" className="hover:text-white">International Patients</Link></li>
              <li><Link to="/corporate-insurance-services" className="hover:text-white">Corporate & Insurance</Link></li>
              <li><Link to="/our-magazine" className="hover:text-white">Diabetes Monitor Magazine</Link></li>
              <li><Link to="/blog" className="hover:text-white">Health Blog</Link></li>
              <li><Link to="/faqs" className="hover:text-white">Diabetes FAQs</Link></li>
              <li><Link to="/careers" className="hover:text-white">Careers</Link></li>
              <li><Link to="/contact-us" className="hover:text-white">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Social Row */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-white/65">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© {new Date().getFullYear()} Dr. Mohan&apos;s Diabetes Specialities Centre. All rights reserved.</span>
            <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms-conditions" className="hover:text-white">Terms & Conditions</Link>
            <Link to="/refunds-cancellation" className="hover:text-white">Refunds & Cancellation</Link>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href={SITE_CONFIG.social.facebook} target="_blank" rel="noreferrer" className="hover:text-[#E8CD83]">
              Facebook
            </a>
            <a href={SITE_CONFIG.social.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#E8CD83]">
              LinkedIn
            </a>
            <a href={SITE_CONFIG.social.instagram} target="_blank" rel="noreferrer" className="hover:text-[#E8CD83]">
              Instagram
            </a>
            <a href={SITE_CONFIG.social.youtube} target="_blank" rel="noreferrer" className="hover:text-[#E8CD83]">
              YouTube
            </a>
            <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noreferrer" className="text-[#E8CD83] font-medium hover:underline">
              WhatsApp 24/7
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
