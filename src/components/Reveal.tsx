import React, { useEffect, useRef, useState } from 'react';

export type RevealVariant = 'up' | 'left' | 'right' | 'scale';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  variant?: RevealVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<RevealVariant, string> = {
  up: 'reveal-up',
  left: 'reveal-left',
  right: 'reveal-right',
  scale: 'reveal-scale',
};

/**
 * Lightweight IntersectionObserver scroll-reveal wrapper with dignified directional variants.
 * Falls back cleanly to visible if observer is unavailable or reduced motion is preferred.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  variant = 'up',
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.96) {
      return;
    }

    setPending(true);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setPending(false);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-base ${VARIANT_CLASSES[variant]} ${pending ? 'reveal-pending' : 'reveal-visible'} ${className}`}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
};
