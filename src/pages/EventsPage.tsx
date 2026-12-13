import { useEffect, useRef, useState } from 'react';
import { Calendar, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { PageHero } from '../components/layout/PageHero';
import { ImagePlaceholder } from '../components/ui/ImagePlaceholder';
import { DetailModal } from '../components/ui/DetailModal';
import { Reveal, StaggerGrid, StaggerItem } from '../components/ui/MotionPrimitives';
import { eventsPageData, type EventItem } from '../data/events';

export function EventsPage() {
  const [activeYear, setActiveYear] = useState<string>('all');
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [currentInViewGroup, setCurrentInViewGroup] = useState<string>(
    eventsPageData.groups[0].id
  );

  const timelineRef = useRef<HTMLDivElement>(null);
  const programmaticScrollTimer = useRef<number | null>(null);
  const isProgrammaticScroll = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress: railProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.25', 'end 0.85'],
  });

  const visibleGroups =
    activeYear === 'all'
      ? eventsPageData.groups
      : eventsPageData.groups.filter((g) => g.id === activeYear);

  useEffect(() => {
    if (activeYear !== 'all') {
      setCurrentInViewGroup(activeYear);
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

    eventsPageData.groups.forEach((g) => {
      const el = document.getElementById(g.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [activeYear]);

  const handleRailClick = (groupId: string) => {
    setCurrentInViewGroup(groupId);
    if (activeYear !== 'all') {
      setActiveYear(groupId);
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
      <PageHero
        title="Our Events"
        breadcrumb="Events"
        subtitle="Hands-on RC aeromodelling workshops, quadcopter builds, school outreach programs, and milestone celebrations."
        bannerOriginalPath={eventsPageData.bannerOriginalPath}
      />

      {/* LEFT SCROLL-TRACKED TIMELINE RAIL + RIGHT EVENT CARDS */}
      <section className="relative py-16 sm:py-24">
        <div className="pointer-events-none absolute inset-0 section-blue-aura opacity-50" />

        <div ref={timelineRef} className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* LEFT: Sticky Academic-Year Timeline Rail + Filter Controls */}
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-24">
                <span className="typo-eyebrow">Timeline</span>
                <h2 className="font-display mt-2 text-xl font-bold text-white">
                  By Academic Year
                </h2>

                <div className="mt-5 flex flex-wrap gap-2 lg:flex-col lg:items-start">
                  <button
                    type="button"
                    onClick={() => setActiveYear('all')}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition ${
                      activeYear === 'all'
                        ? 'bg-blue-600 text-white shadow-[0_0_20px_-4px_rgba(37,99,235,0.65)]'
                        : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
                    }`}
                  >
                    All Years (13)
                  </button>
                </div>

                {/* Vertical Scroll Rail (Desktop) */}
                <div className="relative mt-7 hidden pl-6 lg:block">
                  <div className="absolute top-2 bottom-2 left-[6px] w-[2px] rounded-full bg-white/[0.08]" />
                  <motion.div
                    style={shouldReduceMotion ? { scaleY: 1 } : { scaleY: railProgress }}
                    className="absolute top-2 bottom-2 left-[6px] w-[2px] origin-top rounded-full bg-gradient-to-b from-blue-400 via-blue-500 to-blue-600 shadow-[0_0_12px_rgba(59,130,246,0.8)] will-change-transform"
                  />

                  <ul className="space-y-6">
                    {eventsPageData.groups.map((group) => {
                      const isActive =
                        activeYear === group.id ||
                        (activeYear === 'all' && currentInViewGroup === group.id);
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
                              isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                            }`}
                          >
                            <span className="block font-mono text-xs font-semibold tracking-wide">
                              {group.year}
                            </span>
                            <span className="block font-mono text-[10px] text-zinc-500">
                              {group.events.length}{' '}
                              {group.events.length === 1 ? 'event' : 'events'}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Mobile/Tablet horizontal year filter pills */}
                <div className="mt-3 flex flex-wrap gap-2 lg:hidden">
                  {eventsPageData.groups.map((group) => (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => setActiveYear(group.id)}
                      className={`rounded-md px-3 py-1.5 font-mono text-xs transition ${
                        activeYear === group.id
                          ? 'bg-blue-600 text-white shadow-[0_0_20px_-4px_rgba(37,99,235,0.65)]'
                          : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
                      }`}
                    >
                      {group.year} ({group.events.length})
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* RIGHT: Event Cards */}
            <div className="space-y-16 lg:col-span-9">
              {visibleGroups.map((group) => (
                <div key={group.id} id={group.id} className="scroll-mt-24">
                  <Reveal className="mb-6 flex items-center justify-between border-b border-white/[0.07] pb-4">
                    <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                      {group.year}
                    </h2>
                    <span className="font-mono text-xs text-zinc-500">
                      {group.events.length} {group.events.length === 1 ? 'event' : 'events'}
                    </span>
                  </Reveal>

                  <StaggerGrid className="grid gap-6 md:grid-cols-2">
                    {group.events.map((event) => (
                      <StaggerItem key={event.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedEvent(event)}
                          className="aivera-card group flex h-full w-full flex-col overflow-hidden rounded-2xl text-left"
                        >
                          <ImagePlaceholder
                            originalPath={event.originalImagePath}
                            src={event.imageSrc}
                            label={event.title}
                            aspectClass="aspect-[16/10]"
                            className="w-full"
                          />

                          <div className="flex flex-1 flex-col justify-between p-6">
                            <div>
                              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-blue-400">
                                <Calendar className="h-3.5 w-3.5" />
                                <span>{event.dateLabel}</span>
                              </div>
                              <h3 className="font-display mt-2.5 text-lg font-bold text-white transition-colors duration-200 group-hover:text-blue-400">
                                {event.title}
                              </h3>
                              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                                {event.description}
                              </p>
                            </div>

                            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400">
                              <span>Read event details</span>
                              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </div>
                          </div>
                        </button>
                      </StaggerItem>
                    ))}
                  </StaggerGrid>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <DetailModal
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent?.popupTitle ?? ''}
        subtitle={selectedEvent?.dateLabel}
        description={selectedEvent?.description ?? ''}
        originalImagePath={selectedEvent?.originalImagePath ?? ''}
        imageSrc={selectedEvent?.imageSrc}
      />
    </>
  );
}
