import { useRef } from 'react';
import { ArrowUpRight, ChevronDown, Play } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { homeData } from '../../data/home';
import { siteConfig } from '../../data/siteConfig';

interface CinematicHeroProps {
  onWatchShowcase: () => void;
}

/**
 * Scroll-driven hero for the AeroClub homepage:
 * - At scroll = 0, only the softly faded hero aircraft photograph is visible.
 * - On scroll, the heading zoom-fades in oversized across the viewport,
 *   then smoothly zooms down to its normal resting size as the tagline & CTAs appear.
 */
export function CinematicHero({ onWatchShowcase }: CinematicHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });

  // Hero image: anchored to center top so zooming out never creates a gap below the navbar
  const imageScale = useTransform(scrollYProgress, [0, 0.85], [1.14, 1]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.3, 1], [0.46, 0.58, 0.42]);
  const scrimOpacity = useTransform(scrollYProgress, [0, 0.3], [0.65, 1]);

  // Heading: starts hidden (only background visible), zoom-fades in HUGE, then shrinks to normal size
  const headingOpacity = useTransform(scrollYProgress, [0.05, 0.22, 0.9, 1], [0, 1, 1, 0.85]);
  const headingScale = useTransform(scrollYProgress, [0.05, 0.22, 0.55], [2.35, 1.95, 1]);
  const headingY = useTransform(scrollYProgress, [0.05, 0.55], [20, 0]);

  // Supporting tagline & CTAs appear once heading settles toward normal size
  const taglineOpacity = useTransform(scrollYProgress, [0.42, 0.62, 0.9, 1], [0, 1, 1, 0.85]);
  const taglineScale = useTransform(scrollYProgress, [0.42, 0.62], [1.12, 1]);
  const taglineY = useTransform(scrollYProgress, [0.42, 0.62], [18, 0]);

  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  return (
    <section
      ref={heroRef}
      className={
        shouldReduceMotion
          ? 'relative border-b border-white/[0.06]'
          : 'relative h-[220vh] border-b border-white/[0.06] md:h-[280vh]'
      }
    >
      <div
        className={
          shouldReduceMotion
            ? 'relative flex min-h-[88svh] items-center justify-center overflow-hidden hero-blue-beam pt-28 pb-20'
            : 'sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden hero-blue-beam pt-16'
        }
      >
        {/* Existing hero photograph anchored to top-16 (flush below navbar) so no gap appears on zoom-out */}
        <motion.div
          style={
            shouldReduceMotion
              ? { opacity: 0.55 }
              : {
                  scale: imageScale,
                  opacity: imageOpacity,
                  transformOrigin: 'center top',
                }
          }
          className="pointer-events-none absolute inset-x-0 top-16 bottom-0 will-change-transform"
        >
          <img
            src={homeData.hero.bannerImageSrc}
            alt="AeroClub Nitte aircraft silhouette"
            className="h-full w-full object-cover object-top"
            loading="eager"
            decoding="async"
          />
        </motion.div>

        {/* Atmospheric vignette */}
        <motion.div
          style={shouldReduceMotion ? { opacity: 1 } : { opacity: scrimOpacity }}
          className="pointer-events-none absolute inset-x-0 top-16 bottom-0 bg-gradient-to-b from-[#040b1d]/45 via-[#020409]/35 to-[#020409]/85"
        />
        <div className="pointer-events-none absolute inset-x-0 top-16 bottom-0 ambient-grid opacity-25" />

        {/* Hero Typography & Actions */}
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : {
                    opacity: headingOpacity,
                    scale: headingScale,
                    y: headingY,
                    transformOrigin: 'center center',
                  }
            }
            className="will-change-transform"
          >
            <p className="typo-eyebrow">{siteConfig.institution}</p>

            <h1 className="typo-hero-display mx-auto mt-4 max-w-4xl text-[#f8fafc] drop-shadow-[0_4px_24px_rgba(2,4,9,0.85)]">
              WELCOME TO{' '}
              <span className="typo-gradient-accent">AEROCLUB NITTE</span>
            </h1>
          </motion.div>

          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : { opacity: taglineOpacity, scale: taglineScale, y: taglineY }
            }
            className="will-change-transform"
          >
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-zinc-200 drop-shadow-[0_2px_12px_rgba(2,4,9,0.85)] sm:text-base md:text-lg">
              {homeData.hero.tagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={siteConfig.registrationLinks.primary.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-xs font-semibold tracking-wide text-white shadow-[0_0_28px_-4px_rgba(37,99,235,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-[0_0_36px_-2px_rgba(59,130,246,0.9)]"
              >
                <span>{siteConfig.registrationLinks.primary.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={onWatchShowcase}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-2.5 text-xs font-semibold tracking-wide text-zinc-100 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/45 hover:text-white"
              >
                <Play className="h-3.5 w-3.5 fill-current text-blue-400" />
                <span>Watch Showcase</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Subtle scroll cue on initial load */}
        {!shouldReduceMotion && (
          <motion.div
            style={{ opacity: scrollCueOpacity }}
            className="pointer-events-none absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-1.5 text-center"
          >
            <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-300/90 uppercase">
              Scroll to explore
            </span>
            <ChevronDown className="h-4 w-4 animate-bounce text-blue-400" />
          </motion.div>
        )}
      </div>
    </section>
  );
}
