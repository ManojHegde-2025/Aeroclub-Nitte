import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ImagePlaceholder } from '../components/ui/ImagePlaceholder';
import { DetailModal } from '../components/ui/DetailModal';
import { StaggerGrid, StaggerItem } from '../components/ui/MotionPrimitives';
import { projectsPageData, type ProjectItem } from '../data/projects';

export function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeProjectId, setActiveProjectId] = useState<string>(projectsPageData.items[0].id);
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

  const heroRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const programmaticScrollTimer = useRef<number | null>(null);
  const isProgrammaticScroll = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });

  const titleScale = useTransform(heroProgress, [0, 1], [1, 0.48]);
  const subtitleY = useTransform(heroProgress, [0, 1], [0, isDesktop ? -56 : -16]);
  const subtitleOpacity = useTransform(heroProgress, [0, 0.6], [0.75, 1]);
  const heroScrollCueOpacity = useTransform(heroProgress, [0, 0.2], [1, 0]);

  const { scrollYProgress: railProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.25', 'end 0.85'],
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isProgrammaticScroll.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveProjectId(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );

    projectsPageData.items.forEach((p) => {
      const el = document.getElementById(p.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleRailClick = (projectId: string) => {
    setActiveProjectId(projectId);
    isProgrammaticScroll.current = true;
    if (programmaticScrollTimer.current) {
      window.clearTimeout(programmaticScrollTimer.current);
    }
    programmaticScrollTimer.current = window.setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, 750);

    const el = document.getElementById(projectId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
              <span className="text-blue-400">Projects</span>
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
                  Our <span className="typo-gradient-accent">Projects</span>
                </h1>
              </motion.div>
            </motion.div>

            <motion.p
              style={shouldReduceMotion ? undefined : { opacity: subtitleOpacity, y: subtitleY }}
              className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base will-change-transform"
            >
              Fixed-wing UAVs, hybrid terrestrial-aerial platforms, precision agriculture drones,
              and handcrafted VTOL aircraft built at NMAMIT.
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

      {/* 2. LEFT SCROLL-TRACKED RAIL + RIGHT PROJECTS GRID */}
      <section className="relative py-16 sm:py-24">
        <div className="pointer-events-none absolute inset-0 section-blue-aura opacity-65" />

        <div ref={timelineRef} className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* LEFT: Sticky Project Index Rail */}
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-24">
                <span className="typo-eyebrow">Engineering</span>
                <h2 className="font-display mt-2 text-xl font-bold text-white">
                  Project Index ({projectsPageData.items.length})
                </h2>

                <div className="relative mt-7 pl-6">
                  <div className="absolute top-2 bottom-2 left-[6px] w-[2px] rounded-full bg-white/[0.08]" />
                  <motion.div
                    style={shouldReduceMotion ? { scaleY: 1 } : { scaleY: railProgress }}
                    className="absolute top-2 bottom-2 left-[6px] w-[2px] origin-top rounded-full bg-gradient-to-b from-blue-400 via-blue-500 to-blue-600 shadow-[0_0_12px_rgba(59,130,246,0.8)] will-change-transform"
                  />

                  <ul className="space-y-4">
                    {projectsPageData.items.map((project, idx) => {
                      const isActive = activeProjectId === project.id;
                      return (
                        <li key={project.id} className="relative">
                          <span
                            className={`absolute top-1.5 -left-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border transition-all duration-300 ${
                              isActive
                                ? 'border-blue-300 bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.9)]'
                                : 'border-white/20 bg-[#040814]'
                            }`}
                          />
                          <button
                            type="button"
                            onClick={() => handleRailClick(project.id)}
                            className={`text-left transition-colors ${
                              isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                            }`}
                          >
                            <span className="block font-mono text-[11px] font-semibold tracking-wide">
                              {String(idx + 1).padStart(2, '0')} · {project.title}
                            </span>
                            <span className="block font-mono text-[10px] text-zinc-500">
                              {project.category}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </aside>

            {/* RIGHT: Project Cards */}
            <div className="lg:col-span-9">
              <StaggerGrid className="grid gap-6 md:grid-cols-2">
                {projectsPageData.items.map((project, idx) => (
                  <StaggerItem key={project.id}>
                    <div id={project.id} className="h-full scroll-mt-24">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="aivera-card group flex h-full w-full flex-col overflow-hidden rounded-2xl text-left"
                      >
                        <ImagePlaceholder
                          originalPath={project.originalImagePath}
                          src={project.imageSrc}
                          label={project.title}
                          aspectClass="aspect-[16/10]"
                          className="w-full"
                        />

                        <div className="flex flex-1 flex-col justify-between p-6">
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="flex h-6 w-6 items-center justify-center rounded border border-blue-500/30 bg-blue-600/15 font-mono text-[11px] text-blue-400">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-zinc-400">
                                {project.category}
                              </span>
                            </div>

                            <h2 className="font-display mt-4 text-lg font-bold text-white transition-colors duration-200 group-hover:text-blue-400">
                              {project.title}
                            </h2>
                            <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                              {project.description}
                            </p>
                          </div>

                          <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400">
                            <span>Inspect specifications</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </div>
                        </div>
                      </button>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </div>
        </div>
      </section>

      <DetailModal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.popupTitle ?? ''}
        subtitle={selectedProject?.category}
        description={selectedProject?.description ?? ''}
        originalImagePath={selectedProject?.originalImagePath ?? ''}
        imageSrc={selectedProject?.imageSrc}
      />
    </>
  );
}
