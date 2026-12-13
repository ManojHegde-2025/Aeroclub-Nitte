import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PageHero } from '../components/layout/PageHero';
import { ImagePlaceholder } from '../components/ui/ImagePlaceholder';
import { StaggerGrid, StaggerItem, APPLE_EASE } from '../components/ui/MotionPrimitives';
import { homeData } from '../data/home';

export function GalleryPage() {
  const slides = homeData.gallery.items;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((i) => (i === null ? null : (i + 1) % slides.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((i) => (i === null ? null : (i - 1 + slides.length) % slides.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, slides.length]);

  const activeSlide = selectedIndex !== null ? slides[selectedIndex] : null;

  return (
    <>
      <PageHero
        title="Flight Gallery"
        breadcrumb="Gallery"
        subtitle={homeData.gallery.subtitle}
      />

      <section className="relative py-16 sm:py-24">
        <div className="pointer-events-none absolute inset-0 section-blue-aura opacity-60" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-center justify-between border-b border-white/[0.07] pb-4">
            <span className="typo-eyebrow">Flight Archive</span>
            <span className="font-mono text-xs text-zinc-400">
              {slides.length} Photographs
            </span>
          </div>

          <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {slides.map((slide, idx) => (
              <StaggerItem key={slide.id}>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Open ${slide.label}`}
                  className="aivera-card group relative block w-full overflow-hidden rounded-2xl p-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <ImagePlaceholder
                    originalPath={slide.originalImagePath}
                    src={slide.imageSrc}
                    label={slide.label}
                    aspectClass="aspect-[16/10]"
                    className="rounded-xl"
                  />

                  <div className="mt-2.5 flex items-center justify-between px-2 pb-1">
                    <span className="font-mono text-xs text-zinc-300">
                      Slide {String(slide.slideNumber).padStart(2, '0')}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-blue-400 opacity-80 transition group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3" />
                      <span>Expand</span>
                    </span>
                  </div>
                </button>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <AnimatePresence>
        {activeSlide && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={activeSlide.label}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: APPLE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="aivera-card relative w-full max-w-5xl overflow-hidden rounded-2xl border border-blue-500/30 bg-[#070c18] p-2 sm:p-3"
            >
              <div className="relative overflow-hidden rounded-xl bg-[#040711]">
                <img
                  src={activeSlide.imageSrc}
                  alt={activeSlide.label}
                  className="max-h-[76vh] w-full object-contain"
                />
              </div>

              <div className="mt-3 flex items-center justify-between px-2 pb-1">
                <span className="font-mono text-xs text-zinc-300">
                  {activeSlide.label} — {String(selectedIndex + 1).padStart(2, '0')} / {slides.length}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex - 1 + slides.length) % slides.length)
                    }
                    aria-label="Previous photograph"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 transition hover:border-blue-400/50 hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((selectedIndex + 1) % slides.length)}
                    aria-label="Next photograph"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 transition hover:border-blue-400/50 hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="Close lightbox"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 transition hover:border-blue-400/50 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
