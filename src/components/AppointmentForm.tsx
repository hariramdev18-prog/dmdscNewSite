import React, { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, ExternalLink, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { CENTRE_STATES } from '../data/centres';
import { DOCTORS } from '../data/doctors';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  type AppointmentFormValues,
  type AppointmentValidationErrors,
  validateAppointmentForm,
} from '../utils/calculators';

interface ConfirmedBooking extends AppointmentFormValues {
  referenceId: string;
  createdAt: string;
}

interface AppointmentFormProps {
  defaultDoctorSlug?: string;
  defaultState?: string;
  defaultCentre?: string;
  defaultPackage?: string;
}

const TIME_SLOTS = [
  '08:00 AM – 09:30 AM (Fasting / Early)',
  '09:30 AM – 11:30 AM',
  '11:30 AM – 01:30 PM',
  '02:30 PM – 04:30 PM',
  '04:30 PM – 06:30 PM',
];

const DEPARTMENTS = [
  'Diabetology',
  'Ophthalmology & Retina',
  'Diabetic Foot Care',
  'Cardiac Care',
  'Kidney Care',
  'Diabetes Diet & Nutrition',
  'Diabetes Obesity Centre',
  'Sleep Health & Circadian',
  'Dental Care',
  'Home Care / Lab Collection',
];

const STORAGE_KEY = 'drmohans_appointments_v1';

function loadStoredBookings(): ConfirmedBooking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ConfirmedBooking[]) : [];
  } catch {
    return [];
  }
}

export const AppointmentForm: React.FC<AppointmentFormProps> = ({
  defaultDoctorSlug = '',
  defaultState = 'Tamil Nadu',
  defaultCentre = 'Diabetes Centre in Gopalapuram',
  defaultPackage = '',
}) => {
  const [values, setValues] = useState<AppointmentFormValues>({
    patientName: '',
    phone: '',
    email: '',
    state: defaultState,
    centre: defaultCentre,
    department: 'Diabetology',
    doctorSlug: defaultDoctorSlug,
    preferredDate: '2026-11-24',
    timeSlot: TIME_SLOTS[1],
    packageName: defaultPackage,
    notes: '',
  });
  const [errors, setErrors] = useState<AppointmentValidationErrors>({});
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);
  const [recentBookings, setRecentBookings] = useState<ConfirmedBooking[]>(loadStoredBookings);

  const centresInState = useMemo(() => {
    const st = CENTRE_STATES.find((s) => s.state === values.state);
    return st ? st.centres : [];
  }, [values.state]);

  const handleStateChange = (newState: string) => {
    const st = CENTRE_STATES.find((s) => s.state === newState);
    const firstCentre = st?.centres[0]?.title || '';
    setValues((prev) => ({ ...prev, state: newState, centre: firstCentre }));
    setErrors((prev) => ({ ...prev, state: undefined, centre: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateAppointmentForm(values);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const booking: ConfirmedBooking = {
      ...values,
      referenceId: `DMDSC-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toLocaleString('en-IN'),
    };
    const next = [booking, ...recentBookings].slice(0, 5);
    setRecentBookings(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
    setConfirmed(booking);
    setErrors({});
  };

  if (confirmed) {
    const selectedDoc = DOCTORS.find((d) => d.slug === confirmed.doctorSlug);
    return (
      <div className="bg-white rounded-2xl border border-[#E3E9F2] p-6 sm:p-8 shadow-sm">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-12 h-12 rounded-xl bg-[#EEF4FC] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-[#123B8C]" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D6AD45]">
              Appointment Request Confirmed
            </p>
            <h3 className="text-2xl font-bold text-[#15243B] mt-1">
              Reference #{confirmed.referenceId}
            </h3>
            <p className="text-sm text-[#66758A] mt-1">
              Our care coordinator at {confirmed.centre} will confirm your slot via SMS/WhatsApp on{' '}
              <span className="font-semibold text-[#15243B]">{confirmed.phone}</span>.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-xl bg-[#FCFBF8] border border-[#E3E9F2] text-sm mb-6">
          <div>
            <dt className="text-xs text-[#66758A]">Patient Name</dt>
            <dd className="font-semibold text-[#15243B]">{confirmed.patientName}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#66758A]">Centre & State</dt>
            <dd className="font-semibold text-[#15243B]">{confirmed.centre}, {confirmed.state}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#66758A]">Preferred Date & Slot</dt>
            <dd className="font-semibold text-[#15243B] tabular-nums">
              {confirmed.preferredDate} · {confirmed.timeSlot}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#66758A]">Department / Specialist</dt>
            <dd className="font-semibold text-[#15243B]">
              {selectedDoc ? selectedDoc.name : confirmed.department}
            </dd>
          </div>
          {confirmed.packageName && (
            <div className="sm:col-span-2">
              <dt className="text-xs text-[#66758A]">Selected Health Package</dt>
              <dd className="font-semibold text-[#123B8C]">{confirmed.packageName}</dd>
            </div>
          )}
        </dl>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setConfirmed(null)}
            className="px-5 py-2.5 rounded-xl bg-[#123B8C] text-white text-sm font-semibold hover:bg-[#09265F] transition-colors"
          >
            Book Another Appointment
          </button>
          <a
            href={SITE_CONFIG.bookingPortalUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-[#E3E9F2] text-sm font-semibold text-[#15243B] hover:bg-[#EEF4FC] transition-colors"
          >
            <span>Open Official Enrollment Portal</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white rounded-2xl border border-[#E3E9F2] p-6 sm:p-8 shadow-sm space-y-5"
      >
        {values.packageName && (
          <div className="flex items-center justify-between gap-4 px-4 py-3 rounded-xl bg-[#FAF5E9] border border-[#E8CD83]/60 text-sm">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#09265F]">
                Selected Package:
              </span>{' '}
              <span className="font-bold text-[#15243B]">{values.packageName}</span>
            </div>
            <button
              type="button"
              onClick={() => setValues((v) => ({ ...v, packageName: '' }))}
              className="text-xs font-semibold text-[#123B8C] hover:underline"
            >
              Clear
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="appt-name" className="block text-xs font-semibold text-[#15243B] mb-1.5">
              Patient Full Name *
            </label>
            <input
              id="appt-name"
              type="text"
              value={values.patientName}
              onChange={(e) => {
                setValues((v) => ({ ...v, patientName: e.target.value }));
                setErrors((er) => ({ ...er, patientName: undefined }));
              }}
              placeholder="e.g., Ramesh Sundaram"
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-[#FCFBF8] focus:bg-white transition-colors ${
                errors.patientName ? 'border-red-500' : 'border-[#E3E9F2] focus:border-[#123B8C]'
              }`}
            />
            {errors.patientName && (
              <p role="alert" className="text-xs text-red-600 mt-1">{errors.patientName}</p>
            )}
          </div>

          <div>
            <label htmlFor="appt-phone" className="block text-xs font-semibold text-[#15243B] mb-1.5">
              Mobile Number *
            </label>
            <input
              id="appt-phone"
              type="tel"
              value={values.phone}
              onChange={(e) => {
                setValues((v) => ({ ...v, phone: e.target.value }));
                setErrors((er) => ({ ...er, phone: undefined }));
              }}
              placeholder="+91 98400 00000"
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-[#FCFBF8] focus:bg-white transition-colors ${
                errors.phone ? 'border-red-500' : 'border-[#E3E9F2] focus:border-[#123B8C]'
              }`}
            />
            {errors.phone && (
              <p role="alert" className="text-xs text-red-600 mt-1">{errors.phone}</p>
            )}
          </div>

          <div>
            <label htmlFor="appt-email" className="block text-xs font-semibold text-[#15243B] mb-1.5">
              Email Address (Optional)
            </label>
            <input
              id="appt-email"
              type="email"
              value={values.email}
              onChange={(e) => {
                setValues((v) => ({ ...v, email: e.target.value }));
                setErrors((er) => ({ ...er, email: undefined }));
              }}
              placeholder="patient@example.com"
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-[#FCFBF8] focus:bg-white transition-colors ${
                errors.email ? 'border-red-500' : 'border-[#E3E9F2] focus:border-[#123B8C]'
              }`}
            />
            {errors.email && (
              <p role="alert" className="text-xs text-red-600 mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="appt-dept" className="block text-xs font-semibold text-[#15243B] mb-1.5">
              Clinical Department
            </label>
            <select
              id="appt-dept"
              value={values.department}
              onChange={(e) => setValues((v) => ({ ...v, department: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3E9F2] text-sm bg-[#FCFBF8] focus:bg-white focus:border-[#123B8C]"
            >
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="appt-state" className="block text-xs font-semibold text-[#15243B] mb-1.5">
              State *
            </label>
            <select
              id="appt-state"
              value={values.state}
              onChange={(e) => handleStateChange(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3E9F2] text-sm bg-[#FCFBF8] focus:bg-white focus:border-[#123B8C]"
            >
              {CENTRE_STATES.map((st) => (
                <option key={st.slug} value={st.state}>{st.state}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="appt-centre" className="block text-xs font-semibold text-[#15243B] mb-1.5">
              Preferred Centre *
            </label>
            <select
              id="appt-centre"
              value={values.centre}
              onChange={(e) => setValues((v) => ({ ...v, centre: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3E9F2] text-sm bg-[#FCFBF8] focus:bg-white focus:border-[#123B8C]"
            >
              {centresInState.map((c) => (
                <option key={c.slug} value={c.title}>{c.title}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="appt-doctor" className="block text-xs font-semibold text-[#15243B] mb-1.5">
              Preferred Doctor (Optional)
            </label>
            <select
              id="appt-doctor"
              value={values.doctorSlug}
              onChange={(e) => setValues((v) => ({ ...v, doctorSlug: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3E9F2] text-sm bg-[#FCFBF8] focus:bg-white focus:border-[#123B8C]"
            >
              <option value="">First Available Senior Specialist</option>
              {DOCTORS.map((doc) => (
                <option key={doc.slug} value={doc.slug}>
                  {doc.name} — {doc.designation}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="appt-date" className="block text-xs font-semibold text-[#15243B] mb-1.5">
                Preferred Date *
              </label>
              <input
                id="appt-date"
                type="date"
                value={values.preferredDate}
                onChange={(e) => setValues((v) => ({ ...v, preferredDate: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl border border-[#E3E9F2] text-sm bg-[#FCFBF8] focus:bg-white focus:border-[#123B8C]"
              />
            </div>
            <div>
              <label htmlFor="appt-slot" className="block text-xs font-semibold text-[#15243B] mb-1.5">
                Time Slot *
              </label>
              <select
                id="appt-slot"
                value={values.timeSlot}
                onChange={(e) => setValues((v) => ({ ...v, timeSlot: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl border border-[#E3E9F2] text-sm bg-[#FCFBF8] focus:bg-white focus:border-[#123B8C]"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="appt-notes" className="block text-xs font-semibold text-[#15243B] mb-1.5">
            Clinical Notes or Fasting Test Request (Optional)
          </label>
          <textarea
            id="appt-notes"
            rows={2}
            value={values.notes}
            onChange={(e) => setValues((v) => ({ ...v, notes: e.target.value }))}
            placeholder="Share if you need fasting blood work, CGM review, or wheelchair assistance..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E3E9F2] text-sm bg-[#FCFBF8] focus:bg-white focus:border-[#123B8C]"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2 text-xs text-[#66758A]">
            <ShieldCheck className="w-4 h-4 text-[#123B8C] shrink-0" aria-hidden="true" />
            <span>ISO 9001:2015 & NABH accredited standards · 24/7 Helpline {SITE_CONFIG.helpline}</span>
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#123B8C] text-white text-sm font-semibold hover:bg-[#09265F] transition-colors shrink-0"
          >
            <Calendar className="w-4 h-4 text-[#E8CD83]" aria-hidden="true" />
            <span>Confirm Appointment</span>
          </button>
        </div>
      </form>

      {recentBookings.length > 0 && (
        <div className="bg-[#EEF4FC]/70 rounded-2xl border border-[#E3E9F2] p-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#123B8C] mb-3">
            Your Recent Appointment Requests
          </h4>
          <ul className="space-y-2">
            {recentBookings.map((b) => (
              <li
                key={b.referenceId}
                className="flex flex-wrap items-center justify-between gap-2 bg-white px-4 py-2.5 rounded-xl border border-[#E3E9F2] text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-num font-semibold text-[#123B8C]">{b.referenceId}</span>
                  <span className="text-[#15243B] font-medium">{b.patientName}</span>
                  <span className="text-[#66758A]">·</span>
                  <span className="text-[#66758A] inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3" aria-hidden="true" /> {b.centre}
                  </span>
                </div>
                <span className="text-[#66758A] tabular-nums">{b.preferredDate} ({b.timeSlot})</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
