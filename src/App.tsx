import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { initLenisSmoothScroll, refreshScrollTriggers, registerGsapPlugins } from './animations/gsapSetup';
import { HomePage } from './pages/HomePage';
import {
  AboutOverviewPage,
  AwardsPage,
  DirectorsPage,
  FaqsPage,
  GrowthStoryPage,
  HomagePage,
  TestimonialsPage,
  ThandavPage,
  VisionMissionPage,
} from './pages/AboutPages';
import { PatientCarePage } from './pages/PatientCarePage';
import { DoctorsPage } from './pages/DoctorsPage';
import { DoctorDetailPage } from './pages/DoctorDetailPage';
import { CentresPage } from './pages/CentresPage';
import {
  CharityPage,
  CorporateInsurancePage,
  EducationPage,
  InternationalPatientsPage,
  MagazinePage,
  ResearchPage,
} from './pages/ProgramsPages';
import { HealthPackagesPage } from './pages/HealthPackagesPage';
import { BlogDetailPage, BlogsPage } from './pages/BlogPages';
import {
  BmiCalculatorPage,
  BookAppointmentPage,
  CareersPage,
  ContactPage,
  IdrsCalculatorPage,
  LegalPage,
} from './pages/CalculatorsAndBookingPages';

registerGsapPlugins();

function RouteAndMotionEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const cleanupLenis = initLenisSmoothScroll();
    const onLoad = () => refreshScrollTriggers();
    window.addEventListener('load', onLoad);
    return () => {
      window.removeEventListener('load', onLoad);
      cleanupLenis();
    };
  }, []);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'auto' });
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
    const timer = window.setTimeout(() => {
      refreshScrollTriggers();
    }, 80);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteAndMotionEffects />
      <div className="min-h-screen flex flex-col bg-white text-[#15243B]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#D6AD45] focus:text-[#09265F] focus:font-bold"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />

            {/* About & Heritage */}
            <Route path="/about-us" element={<AboutOverviewPage />} />
            <Route path="/about-us/directors" element={<DirectorsPage />} />
            <Route path="/about-us/growth-story" element={<GrowthStoryPage />} />
            <Route path="/about-us/homage" element={<HomagePage />} />
            <Route path="/about-us/vision-mission" element={<VisionMissionPage />} />
            <Route path="/awards-recognition" element={<AwardsPage />} />
            <Route path="/thandav" element={<ThandavPage />} />
            <Route path="/faqs" element={<FaqsPage />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />

            {/* Patient Care & Specialized Departments */}
            <Route path="/patient-care/:slug" element={<PatientCarePage />} />
            <Route path="/patient-care" element={<PatientCarePage explicitSlug="diabetes-laboratory" />} />
            <Route path="/diabetes-diet" element={<PatientCarePage explicitSlug="diabetes-diet" />} />
            <Route path="/surgeries" element={<PatientCarePage explicitSlug="surgeries" />} />
            <Route path="/surgical-services" element={<PatientCarePage explicitSlug="surgeries" />} />
            <Route
              path="/department-of-sleep-health-circadian"
              element={<PatientCarePage explicitSlug="department-of-sleep-health-circadian" />}
            />
            <Route path="/home-care" element={<PatientCarePage explicitSlug="home-care" />} />
            <Route path="/precision-diabetes" element={<PatientCarePage explicitSlug="precision-diabetes" />} />

            {/* Doctors */}
            <Route path="/doctors" element={<DoctorsPage />} />
            <Route path="/doctors/:slug" element={<DoctorDetailPage />} />

            {/* Centres & Locations */}
            <Route path="/our-diabetes-centers" element={<CentresPage />} />
            <Route path="/our-diabetes-centers/:state" element={<CentresPage />} />
            <Route path="/diabetes-centre-locations/*" element={<CentresPage />} />

            {/* Institutional Programs & Packages */}
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/education" element={<EducationPage />} />
            <Route path="/our-magazine" element={<MagazinePage />} />
            <Route path="/charity" element={<CharityPage />} />
            <Route path="/health-package" element={<HealthPackagesPage />} />
            <Route path="/lab" element={<HealthPackagesPage />} />
            <Route path="/international-patients" element={<InternationalPatientsPage />} />
            <Route path="/corporate-insurance-services" element={<CorporateInsurancePage />} />

            {/* Blog */}
            <Route path="/blog" element={<BlogsPage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />

            {/* Calculators, Booking & Support */}
            <Route path="/idrs-calculator" element={<IdrsCalculatorPage />} />
            <Route path="/bmi-calculator" element={<BmiCalculatorPage />} />
            <Route path="/book-appointment" element={<BookAppointmentPage />} />
            <Route path="/contact-us" element={<ContactPage />} />
            <Route path="/enquiry" element={<ContactPage />} />
            <Route path="/careers" element={<CareersPage />} />

            {/* Legal */}
            <Route
              path="/privacy-policy"
              element={<LegalPage title="Privacy Policy" path="/privacy-policy" />}
            />
            <Route
              path="/drmohans-app-privacy-policy"
              element={<LegalPage title="Dr. Mohan's App Privacy Policy" path="/drmohans-app-privacy-policy" />}
            />
            <Route
              path="/terms-conditions"
              element={<LegalPage title="Terms & Conditions" path="/terms-conditions" />}
            />
            <Route
              path="/refunds-cancellation"
              element={<LegalPage title="Refunds & Cancellation Policy" path="/refunds-cancellation" />}
            />

            {/* Fallback */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
