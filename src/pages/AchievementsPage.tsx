import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Trophy } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ImagePlaceholder } from '../components/ui/ImagePlaceholder';
import { Reveal, StaggerGrid, StaggerItem } from '../components/ui/MotionPrimitives';
import { achievementsPageData } from '../data/achievements';

export function AchievementsPage() {
  const [activeClass, setActiveClass] = useState<string>('all');
  const [currentInViewGroup, setCurrentInViewGroup] = useState<string>(
    achievementsPageData.groups[0].id
  );

  const heroRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const programmaticScrollTimer = useRef<number | null>(null);
  const isProgrammaticScroll = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  // Hero: automatically zoom-fades in large on mount, then shrinks smoothly to normal size on scroll
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });

  const titleScale = useTransform(heroProgress, [0, 1], [1, 0.48]);
  const subtitleY = useTransform(heroProgress, [0, 1], [0, -56]);
  const subtitleOpacity = useTransform(heroProgress, [0, 0.6], [0.75, 1]);
  const heroScrollCueOpacity = useTransform(heroProgress, [0, 0.2], [1, 0]);

  // Left timeline rail scroll progress
  const { scrollYProgress: railProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.25', 'end 0.85'],
  });

  const visibleGroups =
    activeClass === 'all'
      ? achievementsPageData.groups
      : achievementsPageData.groups.filter((g) => g.id === activeClass);

  // Highlight the active class node on the left rail while scrolling
  useEffect(() => {
    if (activeClass !== 'all') {
      setCurrentInViewGroup(activeClass);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (isProgrammaticScroll.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setCurrentInViewGroup(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );

    achievementsPageData.groups.forEach((g) => {
      const el = document.getElementById(g.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [activeClass]);

  const handleRailClick = (groupId: string) => {
    setCurrentInViewGroup(groupId);
    if (activeClass !== 'all') {
      setActiveClass(groupId);
      return;
    }
    isProgrammaticScroll.current = true;
    if (programmaticScrollTimer.current) {
      window.clearTimeout(programmaticScrollTimer.current);
    }
    programmaticScrollTimer.current = window.setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 750);

    const el = document.getElementById(groupId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* 1. AUTO ZOOM-FADE-IN + SCROLL-SHRINK HERO */}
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
              <span className="text-blue-400">Achievements</span>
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
                  Our <span className="typo-gradient-accent">Achievements</span>
                </h1>
              </motion.div>
            </motion.div>

            <motion.p
              style={shouldReduceMotion ? undefined : { opacity: subtitleOpacity, y: subtitleY }}
              className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base will-change-transform"
            >
              National and zonal podium finishes across SAE DDC, SAE ADDC, Boeing IIT National
              Aeromodelling, Wright Flight, and Bharat Mobility Expo.
            </motion.p>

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

      {/* 2. LEFT SCROLL-TRACKED RAIL + RIGHT ACHIEVEMENTS LIST */}
      <section className="relative py-16 sm:py-24">
        <div className="pointer-events-none absolute inset-0 section-blue-aura opacity-50" />

        <div ref={timelineRef} className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* LEFT: Sticky Class Rail + Filter Controls */}
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-24">
                <span className="typo-eyebrow">Timeline</span>
                <h2 className="font-display mt-2 text-xl font-bold text-white">
                  By Graduating Class
                </h2>

                <div className="mt-5 flex flex-wrap gap-2 lg:flex-col lg:items-start">
                  <button
                    type="button"
                    onClick={() => setActiveClass('all')}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition ${
                      activeClass === 'all'
                        ? 'bg-blue-600 text-white shadow-[0_0_20px_-4px_rgba(37,99,235,0.65)]'
                        : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
                    }`}
                  >
                    All Classes (27)
                  </button>
                </div>

                {/* Vertical Scroll Rail */}
                <div className="relative mt-7 hidden pl-6 lg:block">
                  {/* Track background */}
                  <div className="absolute top-2 bottom-2 left-[6px] w-[2px] rounded-full bg-white/[0.08]" />

                  {/* Animated scroll-driven progress rail */}
                  <motion.div
                    style={shouldReduceMotion ? { scaleY: 1 } : { scaleY: railProgress }}
                    className="absolute top-2 bottom-2 left-[6px] w-[2px] origin-top rounded-full bg-gradient-to-b from-blue-400 via-blue-500 to-blue-600 shadow-[0_0_12px_rgba(59,130,246,0.8)] will-change-transform"
                  />

                  <ul className="space-y-6">
                    {achievementsPageData.groups.map((group) => {
                      const isActive =
                        activeClass === group.id ||
                        (activeClass === 'all' && currentInViewGroup === group.id);
                      return (
                        <li key={group.id} className="relative">
                          <span
                            className={`absolute top-1.5 -left-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border transition-all duration-300 ${
                              isActive
                                ? 'border-blue-300 bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.9)]'
                                : 'border-white/20 bg-[#040814]'
                            }`}
                          />
                          <button
                            type="button"
                            onClick={() => handleRailClick(group.id)}
                            className={`text-left transition-colors ${
                              isActive
                                ? 'text-white'
                                : 'text-zinc-400 hover:text-zinc-200'
                            }`}
                          >
                            <span className="block font-mono text-xs font-semibold tracking-wide">
                              {group.label}
                            </span>
                            <span className="block font-mono text-[10px] text-zinc-500">
                              {group.items.length}{' '}
                              {group.items.length === 1 ? 'milestone' : 'milestones'}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Mobile/Tablet horizontal class filter pills */}
                <div className="mt-3 flex flex-wrap gap-2 lg:hidden">
                  {achievementsPageData.groups.map((group) => (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => setActiveClass(group.id)}
                      className={`rounded-md px-3 py-1.5 font-mono text-xs transition ${
                        activeClass === group.id
                          ? 'bg-blue-600 text-white shadow-[0_0_20px_-4px_rgba(37,99,235,0.65)]'
                          : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
                      }`}
                    >
                      {group.label} ({group.items.length})
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* RIGHT: Achievement Cards */}
            <div className="space-y-16 lg:col-span-9">
              {visibleGroups.map((group) => (
                <div key={group.id} id={group.id} className="scroll-mt-24">
                  <Reveal className="mb-6 flex items-center justify-between border-b border-white/[0.07] pb-4">
                    <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                      {group.label}
                    </h2>
                    <span className="font-mono text-xs text-zinc-500">
                      {group.items.length} {group.items.length === 1 ? 'milestone' : 'milestones'}
                    </span>
                  </Reveal>

                  <StaggerGrid className="grid gap-6 md:grid-cols-2">
                    {group.items.map((item, idx) => (
                      <StaggerItem key={item.id}>
                        <article className="aivera-card group flex h-full flex-col overflow-hidden rounded-2xl">
                          <ImagePlaceholder
                            originalPath={item.originalImagePath}
                            src={item.imageSrc}
                            label={item.title}
                            aspectClass="aspect-[16/9]"
                          />

                          <div className="flex flex-1 flex-col p-6">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="flex h-6 w-6 items-center justify-center rounded border border-blue-500/30 bg-blue-600/15 font-mono text-[11px] text-blue-400">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              {item.badge && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-blue-500/35 bg-blue-600/15 px-2.5 py-0.5 font-mono text-[11px] text-blue-300">
                                  <Trophy className="h-3 w-3" />
                                  {item.badge}
                                </span>
                              )}
                            </div>

                            <h3 className="font-display mt-4 text-lg font-bold text-white transition-colors duration-200 group-hover:text-blue-400">
                              {item.title}
                            </h3>
                            <p className="mt-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                              {item.description}
                            </p>
                          </div>
                        </article>
                      </StaggerItem>
                    ))}
                  </StaggerGrid>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
