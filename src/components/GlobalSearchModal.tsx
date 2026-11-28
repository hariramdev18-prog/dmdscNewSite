import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, FileText, Search, Stethoscope, UserRound, X } from 'lucide-react';
import { DOCTORS } from '../data/doctors';
import { CENTRE_STATES } from '../data/centres';
import { PATIENT_SERVICES } from '../data/services';
import { BLOG_POSTS } from '../data/blogs';
import { globalSiteSearch } from '../utils/filters';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const results = useMemo(
    () => globalSiteSearch(query, DOCTORS, CENTRE_STATES, PATIENT_SERVICES, BLOG_POSTS, 14),
    [query]
  );

  if (!isOpen) return null;

  const iconFor = (type: string) => {
    if (type === 'Doctor') return <UserRound className="w-4 h-4 text-[#123B8C]" aria-hidden="true" />;
    if (type === 'Centre') return <Building2 className="w-4 h-4 text-[#123B8C]" aria-hidden="true" />;
    if (type === 'Article') return <FileText className="w-4 h-4 text-[#123B8C]" aria-hidden="true" />;
    return <Stethoscope className="w-4 h-4 text-[#123B8C]" aria-hidden="true" />;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#09265F]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Site-wide Search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#E3E9F2] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E3E9F2]">
          <Search className="w-5 h-5 text-[#123B8C] shrink-0" aria-hidden="true" />
          <label htmlFor="global-search-input" className="sr-only">
            Search doctors, centres, departments, or articles
          </label>
          <input
            id="global-search-input"
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search doctors, 52 centres, eye care, foot care, or health articles..."
            className="w-full text-base text-[#15243B] placeholder-[#66758A] bg-transparent focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-2 rounded-lg text-[#66758A] hover:text-[#15243B] hover:bg-[#EEF4FC] transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4">
          {query.trim().length < 2 ? (
            <div className="py-4 px-2">
              <p className="text-xs font-semibold tracking-wider text-[#66758A] mb-3">
                Popular Destinations
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  { label: 'Dr. V. Mohan — Chairman', path: '/doctors/dr-v-mohan' },
                  { label: 'Eye Care & Retina Clinic', path: '/patient-care/eye-care' },
                  { label: '52 Diabetes Centres Across India', path: '/our-diabetes-centers' },
                  { label: 'Health Packages (52–73 Tests)', path: '/health-package' },
                  { label: 'Indian Diabetes Risk Score (IDRS)', path: '/idrs-calculator' },
                  { label: 'Book an Appointment', path: '/book-appointment' },
                ].map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FAF5E9]/70 hover:bg-[#EEF4FC] text-sm font-medium text-[#15243B] transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#123B8C]" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#66758A]">
              No matches found for &ldquo;{query}&rdquo;. Try searching for a city, specialist name, or service such as &ldquo;Kidney&rdquo; or &ldquo;Chennai&rdquo;.
            </div>
          ) : (
            <ul className="divide-y divide-[#E3E9F2]">
              {results.map((hit, idx) => (
                <li key={`${hit.path}-${idx}`}>
                  <Link
                    to={hit.path}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 px-3 py-3 rounded-lg hover:bg-[#EEF4FC]/70 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 rounded-lg bg-[#EEF4FC] flex items-center justify-center shrink-0">
                        {iconFor(hit.type)}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#15243B] truncate">{hit.title}</p>
                        <p className="text-xs text-[#66758A] truncate">
                          {hit.type} · {hit.subtitle}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#D6AD45] shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
