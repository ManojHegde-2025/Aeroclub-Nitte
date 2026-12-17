import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Linkedin } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { TeamBatch, TeamMember } from '../../data/team';
import { ImagePlaceholder } from '../ui/ImagePlaceholder';
import { APPLE_EASE } from '../ui/MotionPrimitives';

interface TeamMarqueeShowcaseProps {
  batches: TeamBatch[];
  activeBatch: string;
  onSelectBatch: (batchId: string) => void;
}

interface MemberWithBatch {
  member: TeamMember;
  batchLabel: string;
}

export function TeamMarqueeShowcase({
  batches,
  activeBatch,
  onSelectBatch,
}: TeamMarqueeShowcaseProps) {
  const visibleEntries = useMemo<MemberWithBatch[]>(() => {
    const selected =
      activeBatch === 'all' ? batches : batches.filter((b) => b.id === activeBatch);
    return selected.flatMap((b) =>
      b.members.map((member) => ({ member, batchLabel: b.label }))
    );
  }, [batches, activeBatch]);

  const [hoveredEntry, setHoveredEntry] = useState<MemberWithBatch>(visibleEntries[0]);

  useEffect(() => {
    if (visibleEntries.length > 0) {
      setHoveredEntry(visibleEntries[0]);
    }
  }, [visibleEntries]);

  // Distribute members across 3 staggered columns
  const columns = useMemo(() => {
    const cols: [MemberWithBatch[], MemberWithBatch[], MemberWithBatch[]] = [[], [], []];
    visibleEntries.forEach((entry, idx) => {
      cols[idx % 3].push(entry);
    });
    return cols;
  }, [visibleEntries]);

  const current = hoveredEntry ?? visibleEntries[0];

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Left: 3-Column Alternating Vertical Scrolling Mosaic */}
      <div className="order-2 lg:order-1 lg:col-span-7">
        <div className="team-marquee-stage relative h-[480px] overflow-hidden rounded-2xl border border-white/[0.07] bg-[#03060f]/80 p-3 sm:h-[580px] sm:p-4 lg:h-[620px]">
          {/* Top & bottom gradient edge masks */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-[#020409] to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#020409] to-transparent" />

          <div className="grid h-full grid-cols-3 gap-3 sm:gap-4">
            {columns.map((colEntries, colIdx) => {
              if (colEntries.length === 0) return <div key={colIdx} />;
              // Duplicate column items for seamless 50% infinite loop
              const loopItems = [...colEntries, ...colEntries];
              const animClass = colIdx === 1 ? 'team-marquee-up' : 'team-marquee-down';
              const durationSec = Math.max(14, Math.round(colEntries.length * 2.9));
              const offsetClass =
                colIdx === 0 ? '-mt-6' : colIdx === 1 ? 'mt-2' : '-mt-10';

              return (
                <div key={colIdx} className="relative h-full overflow-hidden">
                  <div
                    className={`flex flex-col gap-3 sm:gap-4 ${animClass} ${offsetClass}`}
                    style={{ '--marquee-duration': `${durationSec}s` } as CSSProperties}
                  >
                    {loopItems.map((entry, itemIdx) => {
                      const isActive = current?.member.id === entry.member.id;
                      return (
                        <button
                          key={`${entry.member.id}-${itemIdx}`}
                          type="button"
                          onMouseEnter={() => setHoveredEntry(entry)}
                          onFocus={() => setHoveredEntry(entry)}
                          onClick={() => setHoveredEntry(entry)}
                          aria-label={`${entry.member.name} (${entry.batchLabel})`}
                          className={`group relative w-full shrink-0 overflow-hidden rounded-xl border text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:rounded-2xl ${
                            isActive
                              ? 'border-blue-400/80 shadow-[0_0_24px_-4px_rgba(59,130,246,0.75)]'
                              : 'border-white/[0.08] opacity-85 hover:border-blue-400/50 hover:opacity-100'
                          }`}
                        >
                          <ImagePlaceholder
                            originalPath={entry.member.originalImagePath}
                            src={entry.member.imageSrc}
                            label={entry.member.name}
                            aspectClass="aspect-square"
                            objectPositionClass="object-top"
                            compact
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right: Batch Filters & Hovered Member Details */}
      <div className="order-1 lg:order-2 lg:col-span-5">
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onSelectBatch('all')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition ${
              activeBatch === 'all'
                ? 'bg-blue-600 text-white shadow-[0_0_20px_-4px_rgba(37,99,235,0.65)]'
                : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
            }`}
          >
            All Batches ({batches.reduce((sum, b) => sum + b.members.length, 0)})
          </button>
          {batches.map((batch) => (
            <button
              key={batch.id}
              type="button"
              onClick={() => onSelectBatch(batch.id)}
              className={`rounded-md px-3 py-1.5 font-mono text-[11px] transition ${
                activeBatch === batch.id
                  ? 'bg-blue-600 text-white shadow-[0_0_20px_-4px_rgba(37,99,235,0.65)]'
                  : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
              }`}
            >
              {batch.label.replace(' BATCH', '')} ({batch.members.length})
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {current && (
            <motion.div
              key={current.member.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: APPLE_EASE }}
              className="aivera-card overflow-hidden rounded-2xl p-6 sm:p-7"
            >
              <div className="flex items-start gap-4">
                <div className="w-20 shrink-0 overflow-hidden rounded-xl border border-white/10 sm:w-24">
                  <ImagePlaceholder
                    originalPath={current.member.originalImagePath}
                    src={current.member.imageSrc}
                    label={current.member.name}
                    aspectClass="aspect-square"
                    objectPositionClass="object-top"
                    compact
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                      {current.batchLabel}
                    </span>
                    {current.member.role && (
                      <span className="rounded border border-blue-500/30 bg-blue-600/15 px-2.5 py-0.5 font-mono text-[10px] text-blue-300">
                        {current.member.role}
                      </span>
                    )}
                  </div>

                  <h2 className="typo-section-display mt-3 text-white">
                    {current.member.name}
                  </h2>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-zinc-400">
                    {current.member.department}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                <span className="font-mono text-[11px] text-zinc-500">
                  Hover any portrait on the left to inspect
                </span>

                <a
                  href={current.member.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-blue-500/35 bg-blue-600/15 px-3.5 py-1.5 font-mono text-xs text-blue-200 transition hover:bg-blue-600/25 hover:text-white"
                >
                  <Linkedin className="h-3.5 w-3.5 text-blue-400" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
