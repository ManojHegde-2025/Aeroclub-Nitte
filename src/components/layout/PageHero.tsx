import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface PageHeroProps {
  title: string;
  breadcrumb: string;
  subtitle?: string;
  bannerOriginalPath?: string;
}

export function PageHero({ title, breadcrumb, subtitle }: PageHeroProps) {
  const words = title.trim().split(/\s+/);
  const lastWord = words.length > 1 ? words.pop() : '';
  const leadTitle = words.join(' ');

  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });

  const titleScale = useTransform(heroProgress, [0, 1], [1, 0.48]);
  const subtitleY = useTransform(heroProgress, [0, 1], [0, isDesktop ? -56 : -16]);
  const subtitleOpacity = useTransform(heroProgress, [0, 0.6], [0.75, 1]);
  const heroScrollCueOpacity = useTransform(heroProgress, [0, 0.2], [1, 0]);

  return (
    <section
      ref={heroRef}
      className={
        shouldReduceMotion
          ? 'relative border-b border-white/[0.06]'
          : 'relative h-[120vh] border-b border-white/[0.06] md:h-[128vh]'
      }
    >
      <div
        className={
          shouldReduceMotion
            ? 'relative flex min-h-[90svh] items-center justify-center overflow-hidden hero-blue-beam pt-16'
            : 'sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden hero-blue-beam pt-16'
        }
      >
        <div className="pointer-events-none absolute inset-0 ambient-grid opacity-35" />

        <div className="relative mx-auto w-full max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center justify-center gap-2 font-mono text-xs text-slate-400"
          >
            <Link to="/" className="transition-colors duration-200 hover:text-[#f8fafc]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gray-500" />
            <span className="text-blue-400">{breadcrumb}</span>
          </nav>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.76 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="will-change-transform"
          >
            <motion.div
              style={
                shouldReduceMotion
                  ? undefined
                  : {
                      scale: titleScale,
                      transformOrigin: 'center top',
                    }
              }
              className="will-change-transform"
            >
              <h1 className="font-display mx-auto text-[clamp(2.85rem,10.5vw,8.75rem)] leading-[1.02] font-bold tracking-[-0.03em] text-[#f8fafc]">
                {leadTitle}
                {lastWord && (
                  <>
                    {' '}
                    <span className="typo-gradient-accent">{lastWord}</span>
                  </>
                )}
              </h1>
            </motion.div>
          </motion.div>

          {subtitle && (
            <motion.p
              style={shouldReduceMotion ? undefined : { opacity: subtitleOpacity, y: subtitleY }}
              className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base will-change-transform"
            >
              {subtitle}
            </motion.p>
          )}

          {!shouldReduceMotion && (
            <motion.p
              style={{ opacity: heroScrollCueOpacity }}
              className="mt-8 font-mono text-[10px] tracking-[0.2em] text-zinc-400 uppercase"
            >
              Scroll to explore
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
