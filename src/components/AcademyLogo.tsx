import React from 'react';

interface AcademyLogoProps {
  className?: string;
}

export const AcademyLogo: React.FC<AcademyLogoProps> = ({
  className = 'w-full max-w-[340px] h-auto',
}) => {
  return (
    <img
      src="/assets/aistudio/logo_5b941c92.png"
      alt="সহজ কুরআন শিক্ষা বাংলাদেশ — Easy Learn Quran Bangladesh"
      width={551}
      height={107}
      referrerPolicy="no-referrer"
      className={`block object-contain select-none ${className}`}
    />
  );
};
