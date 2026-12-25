import React from 'react';

interface AcademyLogoProps {
  className?: string;
}

export const AcademyLogo: React.FC<AcademyLogoProps> = ({
  className = 'w-full max-w-[400px] h-auto',
}) => {
  return (
    <img
      src="/assets/aistudio/Easy_Learn_Quran_BD_logo__1__d2c8d0c5.png"
      alt="সহজ কুরআন শিক্ষা বাংলাদেশ — Easy Learn Quran Bangladesh"
      width={1400}
      height={210}
      decoding="async"
      referrerPolicy="no-referrer"
      className={`block object-contain select-none mix-blend-multiply ${className}`}
    />
  );
};
