import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ExternalLink, Mail, MapPin, Phone, Search } from 'lucide-react';
import { CENTRE_STATES } from '../data/centres';
import { filterCentres } from '../utils/filters';
import { useRevealGroup } from '../animations/hooks';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';

export const CentresPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialState = searchParams.get('state') || 'All';
  const [selectedState, setSelectedState] = useState(initialState);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const s = searchParams.get('state');
    if (s) setSelectedState(s);
  }, [searchParams]);

  const filteredCentres = useMemo(
    () => filterCentres(CENTRE_STATES, selectedState, query),
    [selectedState, query]
  );

  const revealRef = useRevealGroup([selectedState, filteredCentres.length]);

  const handleStateSelect = (state: string) => {
    setSelectedState(state);
    if (state === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ state });
    }
  };

  return (
    <div ref={revealRef}>
      <SeoHead
        title="Our Diabetes Centres — 52 Locations Across 8 States"
        description="Locate your nearest Dr. Mohan's Diabetes Specialities Centre across Tamil Nadu, Telangana, Andhra Pradesh, Karnataka, West Bengal, Kerala, Odisha, and Puducherry."
        path="/our-diabetes-centers"
      />
      <PageHero
        kicker="Pan-India Network"
        title="52 Diabetes Centres Across 8 States"
        subtitle="Consistent clinical excellence, NABL diagnostics, and diabetes specialists across 34 Indian cities."
        breadcrumbs={[{ label: 'Our Centres' }]}
      />

      <section className="py-14 bg-[#EEF4FC]/50">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="bg-white rounded-2xl p-5 border border-[#E3E9F2] space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-lg">
                <Search className="w-4 h-4 text-[#66758A] absolute left-3.5 top-3" aria-hidden="true" />
                <label htmlFor="centre-search" className="sr-only">
                  Search by city, locality, pincode, or phone
                </label>
                <input
                  id="centre-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by city, neighbourhood, or pincode (e.g., Gopalapuram, Hyderabad, Bengaluru)..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E3E9F2] text-sm bg-[#FCFBF8] focus:bg-white focus:border-[#123B8C]"
                />
              </div>
              <p className="text-sm text-[#66758A] tabular-nums">
                Showing <span className="font-bold text-[#15243B]">{filteredCentres.length}</span> centres
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter centres by state">
              <button
                type="button"
                role="tab"
                aria-selected={selectedState === 'All'}
                onClick={() => handleStateSelect('All')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  selectedState === 'All'
                    ? 'bg-[#123B8C] text-white'
                    : 'bg-[#FCFBF8] border border-[#E3E9F2] text-[#15243B] hover:border-[#123B8C]'
                }`}
              >
                All States (52)
              </button>
              {CENTRE_STATES.map((st) => (
                <button
                  key={st.slug}
                  type="button"
                  role="tab"
                  aria-selected={selectedState === st.state}
                  onClick={() => handleStateSelect(st.state)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors tabular-nums ${
                    selectedState === st.state
                      ? 'bg-[#123B8C] text-white'
                      : 'bg-[#FCFBF8] border border-[#E3E9F2] text-[#15243B] hover:border-[#123B8C]'
                  }`}
                >
                  {st.state} ({st.centres.length})
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCentres.map((centre) => (
              <div
                key={`${centre.state}-${centre.slug}`}
                data-reveal
                className="bg-white rounded-2xl p-6 border border-[#E3E9F2] flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D6AD45]">
                    {centre.state}
                  </p>
                  <h2 className="text-xl font-bold text-[#15243B]">{centre.title}</h2>
                  <p className="flex items-start gap-2 text-xs sm:text-sm text-[#66758A] leading-relaxed whitespace-pre-line">
                    <MapPin className="w-4 h-4 text-[#123B8C] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{centre.address}</span>
                  </p>
                  {centre.facilities && (
                    <p className="text-xs text-[#66758A] bg-[#FCFBF8] p-3 rounded-xl border border-[#E3E9F2] line-clamp-4">
                      {centre.facilities}
                    </p>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-[#E3E9F2] space-y-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={`tel:${centre.phone.split(',')[0].replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1.5 font-mono-num font-semibold text-[#15243B] hover:text-[#123B8C]"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#123B8C]" aria-hidden="true" />
                      <span>{centre.phone}</span>
                    </a>
                    {centre.email && (
                      <a
                        href={`mailto:${centre.email}`}
                        className="inline-flex items-center gap-1 text-[#66758A] hover:text-[#123B8C]"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{centre.email}</span>
                      </a>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <a
                      href={centre.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#123B8C] hover:underline"
                    >
                      <span>Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <Link
                      to={`/book-appointment?state=${encodeURIComponent(centre.state)}&centre=${encodeURIComponent(centre.title)}`}
                      className="px-3.5 py-2 rounded-lg bg-[#123B8C] text-white font-semibold hover:bg-[#09265F]"
                    >
                      Book Visit
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
