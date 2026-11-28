import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Award, BookOpen, Building2, Calendar, CheckCircle2, GraduationCap } from 'lucide-react';
import { DOCTORS } from '../data/doctors';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

export const DoctorDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const doctor = DOCTORS.find((d) => d.slug === slug) || DOCTORS[0];

  const physicianSchema = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: doctor.name,
    jobTitle: doctor.designation,
    medicalSpecialty: doctor.department || 'Diabetology',
    worksFor: {
      '@type': 'MedicalOrganization',
      name: "Dr. Mohan's Diabetes Specialities Centre",
    },
  };

  return (
    <div>
      <SeoHead
        title={`${doctor.name} — ${doctor.designation}`}
        description={
          doctor.introduction
            ? doctor.introduction.slice(0, 155)
            : `${doctor.name}, ${doctor.designation} at Dr. Mohan's Diabetes Specialities Centre.`
        }
        path={`/doctors/${doctor.slug}`}
        schema={physicianSchema}
      />

      <PageHero
        kicker={doctor.department || 'Diabetology'}
        title={doctor.name}
        subtitle={`${doctor.designation}${doctor.degree ? ` · ${doctor.degree}` : ''}`}
        breadcrumbs={[
          { label: 'Doctors', path: '/doctors' },
          { label: doctor.name },
        ]}
      />

      <section className="py-16 bg-[#FCFBF8]">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl overflow-hidden border border-[#E3E9F2] shadow-xs">
              <div className="aspect-[4/4] bg-[#EEF4FC]">
                <SafeImage
                  src={doctor.image}
                  alt={doctor.name}
                  objectPosition="object-top"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-4">
                {doctor.branch && (
                  <div className="flex items-start gap-2.5 text-sm">
                    <Building2 className="w-4 h-4 text-[#123B8C] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-[#66758A]">Primary Centre</p>
                      <p className="font-semibold text-[#15243B]">{doctor.branch}</p>
                    </div>
                  </div>
                )}
                {doctor.experience && (
                  <div className="flex items-start gap-2.5 text-sm">
                    <GraduationCap className="w-4 h-4 text-[#123B8C] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-[#66758A]">Clinical Experience</p>
                      <p className="font-semibold text-[#15243B] font-mono-num">{doctor.experience} Years</p>
                    </div>
                  </div>
                )}
                <Link
                  to={`/book-appointment?doctor=${doctor.slug}`}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#123B8C] text-white text-sm font-semibold hover:bg-[#09265F] transition-colors"
                >
                  <Calendar className="w-4 h-4 text-[#E8CD83]" aria-hidden="true" />
                  <span>Book Appointment</span>
                </Link>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8 space-y-8">
            {doctor.introduction && (
              <div className="bg-white rounded-2xl p-7 border border-[#E3E9F2]">
                <h2 className="text-xl font-bold text-[#15243B] mb-3">Biography & Clinical Focus</h2>
                <p className="text-sm sm:text-base text-[#15243B]/90 leading-relaxed whitespace-pre-line">
                  {doctor.introduction}
                </p>
              </div>
            )}

            {doctor.areasOfExpertise.length > 0 && (
              <div className="bg-white rounded-2xl p-7 border border-[#E3E9F2]">
                <h2 className="text-xl font-bold text-[#15243B] mb-4">Areas of Clinical Expertise</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {doctor.areasOfExpertise.map((area, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-[#15243B]">
                      <CheckCircle2 className="w-4 h-4 text-[#D6AD45] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {doctor.awardsAndAccolades && (
              <div className="bg-white rounded-2xl p-7 border border-[#E3E9F2]">
                <div className="flex items-center gap-2.5 mb-3">
                  <Award className="w-5 h-5 text-[#D6AD45]" aria-hidden="true" />
                  <h2 className="text-xl font-bold text-[#15243B]">Awards & Accolades</h2>
                </div>
                <p className="text-sm text-[#66758A] leading-relaxed whitespace-pre-line">
                  {doctor.awardsAndAccolades}
                </p>
              </div>
            )}

            {doctor.researchAndPublications && (
              <div className="bg-white rounded-2xl p-7 border border-[#E3E9F2]">
                <div className="flex items-center gap-2.5 mb-3">
                  <BookOpen className="w-5 h-5 text-[#123B8C]" aria-hidden="true" />
                  <h2 className="text-xl font-bold text-[#15243B]">Research & Publications</h2>
                </div>
                <p className="text-sm text-[#66758A] leading-relaxed whitespace-pre-line">
                  {doctor.researchAndPublications}
                </p>
              </div>
            )}

            {!doctor.introduction &&
              !doctor.areasOfExpertise.length &&
              !doctor.awardsAndAccolades && (
                <div className="bg-white rounded-2xl p-7 border border-[#E3E9F2] space-y-3">
                  <h2 className="text-xl font-bold text-[#15243B]">Clinical Practice</h2>
                  <p className="text-sm sm:text-base text-[#66758A] leading-relaxed">
                    {doctor.name} practices in the Department of {doctor.department || 'Diabetology'} as{' '}
                    {doctor.designation}
                    {doctor.branch ? ` at ${doctor.branch}` : ''}. All consultations follow Dr. Mohan&apos;s standardized diabetes care, retinal screening, foot risk evaluation, and precision glycemic protocols.
                  </p>
                </div>
              )}
          </div>
        </div>
      </section>
    </div>
  );
};
