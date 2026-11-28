import React, { useState } from 'react';
import { Stethoscope } from 'lucide-react';

interface SafeImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
  objectPosition?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
  objectPosition = 'object-center',
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#09265F] via-[#123B8C] to-[#174DA8] text-white/90 p-4 text-center ${className}`}
      >
        <Stethoscope className="w-7 h-7 text-[#E8CD83] mb-2" strokeWidth={1.6} aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide text-[#F4E6BE] line-clamp-2 max-w-[16ch]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${objectPosition} ${className}`}
    />
  );
};
