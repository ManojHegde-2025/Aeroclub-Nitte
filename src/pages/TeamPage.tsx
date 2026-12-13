import { useState } from 'react';
import { Linkedin } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { ImagePlaceholder } from '../components/ui/ImagePlaceholder';
import { Reveal, StaggerGrid, StaggerItem } from '../components/ui/MotionPrimitives';
import { TeamMarqueeShowcase } from '../components/team/TeamMarqueeShowcase';
import { teamPageData } from '../data/team';

export function TeamPage() {
  const [activeBatch, setActiveBatch] = useState<string>('all');

  const visibleBatches =
    activeBatch === 'all'
      ? teamPageData.batches
      : teamPageData.batches.filter((b) => b.id === activeBatch);

  return (
    <>
      <PageHero
        title="Our Team"
        breadcrumb="Team"
        subtitle={teamPageData.quote}
        bannerOriginalPath={teamPageData.bannerOriginalPath}
      />

      <section className="relative py-16 sm:py-24">
        <div className="pointer-events-none absolute inset-0 section-blue-aura opacity-70" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-20">
            <TeamMarqueeShowcase
              batches={teamPageData.batches}
              activeBatch={activeBatch}
              onSelectBatch={setActiveBatch}
            />
          </div>

          <div className="space-y-16">
            {visibleBatches.map((batch) => (
              <div key={batch.id} id={batch.id}>
                <Reveal className="mb-6 flex items-center justify-between border-b border-white/[0.07] pb-4">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                    {batch.label}
                  </h2>
                  <span className="font-mono text-xs text-zinc-500">
                    {batch.members.length} members
                  </span>
                </Reveal>

                <StaggerGrid className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {batch.members.map((member) => (
                    <StaggerItem key={member.id}>
                      <article className="aivera-card group flex h-full flex-col overflow-hidden rounded-xl">
                        <ImagePlaceholder
                          originalPath={member.originalImagePath}
                          src={member.imageSrc}
                          label={member.name}
                          aspectClass="aspect-square"
                          objectPositionClass="object-top"
                          compact
                        />

                        <div className="flex flex-1 flex-col justify-between p-4">
                          <div>
                            {member.role && (
                              <span className="mb-2 inline-block rounded border border-blue-500/30 bg-blue-600/15 px-2 py-0.5 font-mono text-[10px] text-blue-300">
                                {member.role}
                              </span>
                            )}
                            <h3 className="font-display text-sm font-bold text-white transition-colors duration-200 group-hover:text-blue-400">
                              {member.name}
                            </h3>
                            <p className="mt-1 text-[11px] leading-snug text-zinc-400">
                              {member.department}
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                            <span className="font-mono text-[10px] text-zinc-500">
                              {batch.label.replace(' BATCH', '')}
                            </span>
                            <a
                              href={member.linkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${member.name} on LinkedIn`}
                              className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400 transition-colors hover:text-blue-400"
                            >
                              <Linkedin className="h-3.5 w-3.5" />
                              <span>Profile</span>
                            </a>
                          </div>
                        </div>
                      </article>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
