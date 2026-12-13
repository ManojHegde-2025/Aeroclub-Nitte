import { Linkedin } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { ImagePlaceholder } from '../components/ui/ImagePlaceholder';
import { Reveal } from '../components/ui/MotionPrimitives';
import { mentorsPageData } from '../data/mentors';

export function MentorsPage() {
  return (
    <>
      <PageHero
        title="Our Mentors"
        breadcrumb="Mentors"
        subtitle="Faculty guidance and pioneering leadership shaping AeroClub Nitte since inception."
        bannerOriginalPath={mentorsPageData.bannerOriginalPath}
      />

      <section className="relative py-16 sm:py-24">
        <div className="pointer-events-none absolute inset-0 section-blue-aura opacity-70" />

        <div className="relative mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          {mentorsPageData.mentors.map((mentor, idx) => (
            <Reveal key={mentor.id} delay={idx * 0.08}>
              <article className="aivera-card group grid overflow-hidden rounded-2xl md:grid-cols-12">
                <div className="md:col-span-3">
                  <ImagePlaceholder
                    originalPath={mentor.originalImagePath}
                    src={mentor.imageSrc}
                    label={mentor.name}
                    aspectClass="aspect-[2/2] md:h-full "
                    objectPositionClass="object-top"
                    className="h-full w-full"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-8">
                  <div>
                    <span className="inline-block rounded border border-blue-500/30 bg-blue-600/15 px-2.5 py-0.5 font-mono text-[11px] text-blue-300">
                      {mentor.role}
                    </span>
                    <h2 className="font-display mt-4 text-2xl font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-blue-400 sm:text-3xl">
                      {mentor.name}
                    </h2>
                    <p className="mt-4 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                      {mentor.biography}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/[0.06] pt-4">
                    <a
                      href={mentor.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-zinc-300 transition hover:border-blue-500/40 hover:text-white"
                    >
                      <Linkedin className="h-3.5 w-3.5 text-blue-400" />
                      <span>Connect on LinkedIn</span>
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
