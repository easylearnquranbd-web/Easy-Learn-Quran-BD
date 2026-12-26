export interface ResponsiveImageSources {
  src: string;
  srcSet?: string;
  sizes?: string;
  webpSrcSet?: string;
  fallbackSrc: string;
}

const LOCAL_WEBP_MAP: Record<string, { src: string; srcSet: string }> = {
  '/assets/og-banner.jpg': {
    src: '/assets/optimized/og-banner-1024.webp',
    srcSet:
      '/assets/optimized/og-banner-640.webp 640w, /assets/optimized/og-banner-1024.webp 1024w',
  },
  '/assets/optimized/og-banner-1024.webp': {
    src: '/assets/optimized/og-banner-1024.webp',
    srcSet:
      '/assets/optimized/og-banner-640.webp 640w, /assets/optimized/og-banner-1024.webp 1024w',
  },
  '/assets/aistudio/Screenshot_1_09b2c881.png': {
    src: '/assets/optimized/gallery-portal-1024.webp',
    srcSet:
      '/assets/optimized/gallery-portal-640.webp 640w, /assets/optimized/gallery-portal-1024.webp 1024w',
  },
  '/assets/optimized/gallery-portal-1024.webp': {
    src: '/assets/optimized/gallery-portal-1024.webp',
    srcSet:
      '/assets/optimized/gallery-portal-640.webp 640w, /assets/optimized/gallery-portal-1024.webp 1024w',
  },
  '/assets/aistudio/ELQBD_1_671312b0.png': {
    src: '/assets/optimized/gallery-emblem-1024.webp',
    srcSet:
      '/assets/optimized/gallery-emblem-640.webp 640w, /assets/optimized/gallery-emblem-1024.webp 1024w',
  },
  '/assets/optimized/gallery-emblem-1024.webp': {
    src: '/assets/optimized/gallery-emblem-1024.webp',
    srcSet:
      '/assets/optimized/gallery-emblem-640.webp 640w, /assets/optimized/gallery-emblem-1024.webp 1024w',
  },
  '/assets/aistudio/setbsetgdrserht_3571d28b.jpg': {
    src: '/assets/optimized/gallery-demo-1024.webp',
    srcSet:
      '/assets/optimized/gallery-demo-640.webp 640w, /assets/optimized/gallery-demo-1024.webp 1024w',
  },
  '/assets/optimized/gallery-demo-1024.webp': {
    src: '/assets/optimized/gallery-demo-1024.webp',
    srcSet:
      '/assets/optimized/gallery-demo-640.webp 640w, /assets/optimized/gallery-demo-1024.webp 1024w',
  },
};

export function getResponsiveGalleryImage(rawUrl: string): {
  src: string;
  srcSet?: string;
} {
  const mapped = LOCAL_WEBP_MAP[rawUrl];
  if (mapped) return mapped;
  return { src: rawUrl };
}
