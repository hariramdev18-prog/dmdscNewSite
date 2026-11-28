import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { DOCTORS } from '../data/doctors';
import { filterDoctors } from '../utils/filters';
import { useRevealGroup } from '../animations/hooks';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

export const DoctorsPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('All');
  const [branch, setBranch] = useState('All');

  const departments = useMemo(() => {
    const set = new Set<string>();
    DOCTORS.forEach((d) => {
      if (d.department) set.add(d.department.trim());
    });
    return ['All', ...Array.from(set).sort()];
  }, []);

  const branches = useMemo(() => {
    const set = new Set<string>();
    DOCTORS.forEach((d) => {
      if (d.branch) set.add(d.branch.trim());
    });
    return ['All', ...Array.from(set).sort()];
  }, []);

  const filtered = useMemo(
    () => filterDoctors(DOCTORS, query, department, branch),
    [query, department, branch]
  );

  const revealRef = useRevealGroup([filtered.length]);

  return (
    <div ref={revealRef}>
      <SeoHead
        title="Doctors & Specialists"
        description="Meet all 76+ specialists across Diabetology, Ophthalmology, Podiatry, Hepatology, and Sleep Health at Dr. Mohan's Diabetes Specialities Centre."
        path="/doctors"
      />
      <PageHero
        kicker="Medical Faculty"
        title="Our Doctors & Specialists"
        subtitle="Browse 76 official physician profiles across Diabetology, Retinal Care, Podiatry, Cardiology, Nephrology, and Metabolic Medicine."
        breadcrumbs={[{ label: 'Doctors' }]}
      />

      <section className="py-14 bg-[#FCFBF8]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-8">
          {/* Search & Filters */}
          <div className="bg-white rounded-2xl p-5 border border-[#E3E9F2] grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-5">
              <label htmlFor="doc-search" className="block text-xs font-semibold text-[#15243B] mb-1.5">
                Search by Doctor Name, Qualification, or Expertise
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#66758A] absolute left-3.5 top-3" aria-hidden="true" />
                <input
                  id="doc-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g., Dr. V. Mohan, Anjana, Retinopathy, Chennai..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E3E9F2] text-sm bg-[#FCFBF8] focus:bg-white focus:border-[#123B8C]"
                />
              </div>
            </div>

            <div className="md:col-span-3">
              <label htmlFor="doc-dept" className="block text-xs font-semibold text-[#15243B] mb-1.5">
                Specialty / Department
              </label>
              <select
                id="doc-dept"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3E9F2] text-sm bg-[#FCFBF8]"
              >
                {departments.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label htmlFor="doc-branch" className="block text-xs font-semibold text-[#15243B] mb-1.5">
                Centre / Branch
              </label>
              <select
                id="doc-branch"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3E9F2] text-sm bg-[#FCFBF8]"
              >
                {branches.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-1 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setDepartment('All');
                  setBranch('All');
                }}
                className="w-full py-2.5 px-3 rounded-xl border border-[#E3E9F2] text-xs font-semibold text-[#123B8C] hover:bg-[#EEF4FC]"
              >
                Reset
              </button>
            </div>
          </div>

          <p className="text-sm text-[#66758A] tabular-nums">
            Showing <span className="font-bold text-[#15243B]">{filtered.length}</span> of {DOCTORS.length} specialists
          </p>

          {filtered.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-[#E3E9F2]">
              <p className="text-base font-semibold text-[#15243B]">No doctors matched your filter criteria.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setDepartment('All');
                  setBranch('All');
                }}
                className="mt-4 px-5 py-2.5 rounded-xl bg-[#123B8C] text-white text-sm font-semibold"
              >
                Show All {DOCTORS.length} Specialists
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filtered.map((doc) => (
                <Link
                  key={doc.slug}
                  to={`/doctors/${doc.slug}`}
                  data-reveal
                  className="group bg-white rounded-2xl overflow-hidden border border-[#E3E9F2] hover:border-[#123B8C] transition-all flex flex-col"
                >
                  <div className="aspect-[4/4] bg-[#EEF4FC] overflow-hidden">
                    <SafeImage
                      src={doc.image}
                      alt={doc.name}
                      objectPosition="object-top"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#66758A] mb-1">
                        {doc.department || 'Diabetology'}
                        {doc.experience ? ` · ${doc.experience} yrs` : ''}
                      </p>
                      <h2 className="text-lg font-bold text-[#15243B] group-hover:text-[#123B8C]">
                        {doc.name}
                      </h2>
                      <p className="text-xs text-[#66758A] mt-1 line-clamp-2">{doc.designation}</p>
                      {doc.branch && (
                        <p className="text-xs text-[#123B8C] mt-2 font-medium line-clamp-1">
                          {doc.branch}
                        </p>
                      )}
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#E3E9F2] flex items-center justify-between text-xs font-semibold text-[#123B8C]">
                      <span>View Profile</span>
                      <span className="h-0.5 w-6 bg-[#D6AD45] group-hover:w-10 transition-all" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
