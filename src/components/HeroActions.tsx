import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CENTRE_STATES, type DiabetesCentre } from "../data/centres";
import { CENTRE_COORDS } from "../data/centreCoords";

type Status = "idle" | "locating" | "done" | "error";

interface NearestResult {
  centre: DiabetesCentre;
  distanceKm: number;
  user: { lat: number; lng: number };
}

const ALL_CENTRES = CENTRE_STATES.flatMap((s) => s.centres).filter(
  (c) => CENTRE_COORDS[c.slug],
);

const toRad = (deg: number) => (deg * Math.PI) / 180;

const distanceKm = (lat1: number, lng1: number, lat2: number, lng2: number) => {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
};

const flatAddress = (c: DiabetesCentre) =>
  `${c.title} ${c.address}`.replace(/\s*\n\s*/g, ", ");

const errorMessage = (err: GeolocationPositionError | null): string => {
  if (!err) return "Your browser does not support location access.";
  if (err.code === err.PERMISSION_DENIED)
    return "Location permission was blocked. Allow location for this site in the browser address bar, then try again.";
  if (err.code === err.POSITION_UNAVAILABLE)
    return "Could not detect your location. Please try again.";
  return "Location request timed out. Please try again.";
};

export const HeroActions: React.FC = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<NearestResult | null>(null);
  const [error, setError] = useState("");

  const findNearMe = () => {
    if (!("geolocation" in navigator)) {
      setError(errorMessage(null));
      setStatus("error");
      return;
    }
    setStatus("locating");
    setError("");

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        let best: NearestResult | null = null;
        for (const centre of ALL_CENTRES) {
          const [lat, lng] = CENTRE_COORDS[centre.slug];
          const d = distanceKm(latitude, longitude, lat, lng);
          if (!best || d < best.distanceKm) {
            best = {
              centre,
              distanceKm: d,
              user: { lat: latitude, lng: longitude },
            };
          }
        }
        setResult(best);
        setStatus(best ? "done" : "error");
        if (!best) setError("No centres found.");
      },
      (err) => {
        setError(errorMessage(err));
        setStatus("error");
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
    );
  };

  const directionsUrl = result
    ? `https://www.google.com/maps/dir/?api=1&origin=${result.user.lat},${result.user.lng}&destination=${encodeURIComponent(
        flatAddress(result.centre),
      )}`
    : "#";

  const embedUrl = result
    ? `https://maps.google.com/maps?q=${encodeURIComponent(
        flatAddress(result.centre),
      )}&z=15&output=embed`
    : "";

  return (
    <>
      <div className="mt-9 flex flex-wrap gap-3.5">
        <Link
          to="/doctors"
          className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-gradient-to-br from-[#E6C65C] to-[#C9A227] px-7 text-[15px] font-bold text-[#071B4D] shadow-[0_10px_24px_rgba(201,162,39,0.35)] transition-transform hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(201,162,39,0.5)]"
        >
          Find a Doctor
        </Link>
        <button
          type="button"
          onClick={findNearMe}
          disabled={status === "locating"}
          className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border-2 border-white/45 px-7 text-[15px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white hover:text-[#071B4D] disabled:cursor-wait disabled:opacity-70"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          {status === "locating" ? "Finding nearest centre…" : "Find Near Me"}
        </button>
      </div>

      <div aria-live="polite">
        {status === "error" && (
          <p className="mt-4 max-w-[560px] rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-[14px] text-[#FFE3E3]">
            {error}{" "}
            <Link to="/our-diabetes-centers" className="font-bold underline">
              Browse all centres
            </Link>
          </p>
        )}

        {status === "done" && result && (
          <div className="mt-5 max-w-[560px] overflow-hidden rounded-2xl bg-white text-[#071B4D] shadow-[0_18px_40px_rgba(0,0,0,0.3)]">
            <iframe
              title={`Map of ${result.centre.title}`}
              src={embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[220px] w-full border-0"
            />
            <div className="p-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A6D0F]">
                Nearest centre · {Math.round(result.distanceKm)} km away
              </p>
              <h3 className="mt-1 text-[19px] font-bold leading-tight">
                {result.centre.title}
              </h3>
              <p className="mt-1.5 whitespace-pre-line text-[13.5px] leading-[1.5] text-[#55607A]">
                {result.centre.address}
              </p>
              {result.distanceKm > 150 && (
                <p className="mt-2 text-[13px] font-semibold text-[#8A6D0F]">
                  No centre within 150 km. This is the closest one.
                </p>
              )}
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center rounded-full bg-[#1238A6] px-5 text-[14px] font-bold text-white transition-colors hover:bg-[#09265F]"
                >
                  Get directions
                </a>
                <a
                  href={`tel:${result.centre.phone.split(",")[0].replace(/\s/g, "")}`}
                  className="inline-flex min-h-[44px] items-center rounded-full border-2 border-[#1238A6] px-5 text-[14px] font-bold text-[#1238A6] transition-colors hover:bg-[#EEF3FF]"
                >
                  Call
                </a>
                <Link
                  to="/our-diabetes-centers"
                  className="inline-flex min-h-[44px] items-center px-2 text-[14px] font-bold text-[#1238A6] hover:underline"
                >
                  All locations →
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
