import React, { useState } from "react";

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  fallbackInitials?: string;
  className?: string;
  imgClassName?: string;
  overlayGradient?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackLabel,
  fallbackInitials,
  className = "",
  imgClassName = "object-cover",
  overlayGradient = false,
}) => {
  const [failed, setFailed] = useState(false);

  //   if (failed) {
  //     return (
  //       <div
  //         className={`relative flex items-end overflow-hidden bg-gradient-to-br from-[#1F4FD0] via-[#0F2E86] to-[#071B4D] p-4 text-[#E6C65C] ${className}`}
  //         role="img"
  //         aria-label={alt}
  //       >
  //         {fallbackInitials && (
  //           <span className="font-serif-display pointer-events-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 text-7xl leading-none text-[#E6C65C]/80">
  //             {fallbackInitials}
  //           </span>
  //         )}
  //         <span className="relative z-10 rounded-lg bg-[#071B4D]/80 px-2.5 py-1 text-xs font-bold tracking-wide text-[#E6C65C]">
  //           {fallbackLabel}
  //         </span>
  //       </div>
  //     );
  //   }

  return (
    <div className={`relative overflow-hidden bg-[#0F2E86]/10 ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={`h-full w-full ${imgClassName}`}
      />
      {overlayGradient && (
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071B4D]/80 via-[#071B4D]/25 to-transparent"
          aria-hidden="true"
        />
      )}
    </div>
  );
};
