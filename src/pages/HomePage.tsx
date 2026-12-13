import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  ArrowUpRight,
  Linkedin,
  Trophy,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { homeData } from '../data/home';
import { teamPageData } from '../data/team';
import { achievementsPageData } from '../data/achievements';
import { ImagePlaceholder } from '../components/ui/ImagePlaceholder';
import { CinematicHero } from '../components/home/CinematicHero';
import {
  Reveal,
  WordReveal,
  ProgressiveText,
  SlideReveal,
  AnimatedCounter,
  APPLE_EASE,
} from '../components/ui/MotionPrimitives';

const verifiedClubStats = [
  { value: '65', label: 'Core & Alumni Members Across 5 Batches' },
  { value: '27', label: 'National & Zonal Competition Milestones' },
  { value: '10', label: 'Engineered UAV & RC Projects' },
  { value: '13', label: 'Workshops & Outreach Events' },
];

const verifiedPolicyFaqs = [
  {
    question: 'Who is eligible for AeroClub Nitte membership and what is the fee?',
    answer:
      'Membership is open to students of NMAMIT. The one-time membership fee is ₹400, valid for the entire duration of your course at NMAMIT, and is non-transferable.',
  },
  {
    question: 'What benefits do registered AeroClub members receive?',
    answer:
      'Registered members receive discounted access to premium workshops (such as RC Workshop and Quadcopter Workshop), priority access to registrations for limited-seat events, and eligibility to participate in internal club activities and training programs.',
  },
  {
    question: 'How are workshop kits and certificates delivered?',
    answer:
      'AeroClub Nitte is a student club and does not ship physical products. All communication, certificates, and updates are shared digitally via registered emails or college-approved platforms. Physical workshop kits are handed over in person at the college campus.',
  },
  {
    question: 'What is the refund and cancellation policy for membership and events?',
    answer:
      'The ₹400 membership fee is non-refundable under normal circumstances once paid. Workshop or event fees are refundable only if the event is canceled by the club. Valid refund requests can be emailed to aeroclub.nmamit@nitte.edu.in within 48 hours of payment with proof of transaction.',
  },
];

export function HomePage() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [activeActivityIndex, setActiveActivityIndex] = useState(0);
  const [teamOffset, setTeamOffset] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(2);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [galleryPaused, setGalleryPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const activeActivity = homeData.whatWeDo.items[activeActivityIndex];
  const secondaryActivity =
    homeData.whatWeDo.items[(activeActivityIndex + 1) % homeData.whatWeDo.items.length];

  const featuredMembers = teamPageData.batches[0].members.slice(0, 10);
  const visibleMembers = featuredMembers.slice(teamOffset, teamOffset + 3);
  const canPrevTeam = teamOffset > 0;
  const canNextTeam = teamOffset + 3 < featuredMembers.length;

  const featuredAchievements = achievementsPageData.groups[0].items.slice(0, 3);

  const totalSlides = homeData.gallery.items.length;
  const currentSlide = homeData.gallery.items[galleryIndex];

  useEffect(() => {
    if (prefersReducedMotion || galleryPaused) return;
    const timer = window.setInterval(() => {
      setGalleryIndex((i) => (i + 1) % totalSlides);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, galleryPaused, totalSlides]);

  return (
    <>
      {/* 1. HERO SECTION */}
      <CinematicHero onWatchShowcase={() => setVideoOpen(true)} />

      {/* 2. ABOUT SECTION */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="typo-eyebrow">About AeroClub</span>
            <h2 className="typo-section-display mt-3 text-white">
              <WordReveal text="A Connected Community Pushing the Limits of Aviation" />
            </h2>
            <ProgressiveText
              text={homeData.about.description}
              className="typo-body mt-5 max-w-[65ch]"
            />

            <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-7 border-t border-white/[0.07] pt-8 sm:grid-cols-4">
              {verifiedClubStats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    <AnimatedCounter value={stat.value} />
                  </p>
                  <p className="mt-1.5 text-xs leading-snug text-zinc-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. VISION & MISSION */}
      <section className="relative py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 section-blue-aura" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="typo-eyebrow">Our Purpose</span>
            <h2 className="typo-section-display mt-3 text-white">
              <WordReveal text="Guided by a Clear Mission and a Long-Term Vision for Flight" />
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="mt-14">
            <div className="aivera-card relative overflow-hidden rounded-2xl px-6 py-12 sm:px-12 sm:py-16">
              <div className="pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/35 blur-[75px]" />

              <div className="relative grid items-center gap-10 lg:grid-cols-11">
                <div className="lg:col-span-4">
                  <h3 className="typo-supporting-heading text-white">Mission</h3>
                  <p className="typo-body mt-3 text-zinc-400">
                    {homeData.about.mission}
                  </p>
                </div>

                <div className="flex items-center justify-center lg:col-span-3">
                  <div className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-blue-500/45 lg:block" />
                  <img
                    src="/images/home/aeroclub-logo.png"
                    alt="AeroClub Nitte Logo"
                    className="relative mx-4 h-24 w-auto shrink-0 object-contain drop-shadow-[0_0_24px_rgba(37,99,235,0.45)]"
                  />
                  <div className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-blue-500/45 lg:block" />
                </div>

                <div className="lg:col-span-4 lg:text-right">
                  <h3 className="typo-supporting-heading text-white">Vision</h3>
                  <p className="typo-body mt-3 text-zinc-400">
                    {homeData.about.vision}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. WHAT WE DO */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <SlideReveal direction="left" className="lg:col-span-5">
              <span className="typo-eyebrow">Capabilities</span>
              <h2 className="typo-section-display mt-3 text-white">
                {homeData.whatWeDo.title}
              </h2>
              <p className="typo-body mt-3 max-w-[55ch] text-zinc-400">
                {homeData.whatWeDo.subtitle}
              </p>

              <div className="relative mt-12 h-80 sm:h-96">
                <div className="pointer-events-none absolute top-1/2 left-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/25 blur-[70px]" />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeActivity.id}
                    initial={{ opacity: 0, scale: 0.96, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, y: -6 }}
                    transition={{ duration: 0.4, ease: APPLE_EASE }}
                    className="aivera-card group absolute top-4 left-0 z-10 w-[68%] -rotate-6 overflow-hidden rounded-xl p-1.5"
                  >
                    <ImagePlaceholder
                      originalPath={activeActivity.originalImagePath}
                      src={activeActivity.imageSrc}
                      label={activeActivity.title}
                      aspectClass="aspect-[4/3]"
                      compact
                      className="rounded-lg"
                    />
                  </motion.div>
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={secondaryActivity.id}
                    initial={{ opacity: 0, scale: 0.96, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, y: -6 }}
                    transition={{ duration: 0.45, delay: 0.05, ease: APPLE_EASE }}
                    className="aivera-card group absolute right-0 bottom-2 w-[66%] rotate-6 overflow-hidden rounded-xl p-1.5"
                  >
                    <ImagePlaceholder
                      originalPath={secondaryActivity.originalImagePath}
                      src={secondaryActivity.imageSrc}
                      label={secondaryActivity.title}
                      aspectClass="aspect-[4/3]"
                      compact
                      className="rounded-lg"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </SlideReveal>

            <SlideReveal direction="right" delay={0.08} className="space-y-3 lg:col-span-7">
              {homeData.whatWeDo.items.map((item, idx) => {
                const isActive = idx === activeActivityIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveActivityIndex(idx)}
                    className={`aivera-card group w-full rounded-xl p-5 text-left ${
                      isActive
                        ? 'border-blue-500/45 shadow-[0_0_32px_-12px_rgba(37,99,235,0.45)]'
                        : 'opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border border-blue-500/30 bg-blue-600/15 font-mono text-[11px] text-blue-400">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-medium text-white transition-colors duration-200 group-hover:text-blue-400">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </SlideReveal>
          </div>
        </div>
      </section>

      {/* 5. TEAM HORIZONTAL PORTRAIT SHOWCASE */}
      <section className="relative overflow-hidden border-y border-white/[0.06] py-24 sm:py-28">
        <div className="pointer-events-none absolute inset-0 section-blue-aura" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <SlideReveal direction="left" className="lg:col-span-4">
              <span className="typo-eyebrow">Our Team</span>
              <h2 className="typo-section-display mt-3 text-white">
                Meet the People Behind AeroClub
              </h2>
              <p className="typo-body mt-3 text-zinc-400">
                {teamPageData.quote}
              </p>

              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => canPrevTeam && setTeamOffset((o) => o - 1)}
                  disabled={!canPrevTeam}
                  aria-label="Previous team members"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:border-blue-500/40 hover:text-white disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => canNextTeam && setTeamOffset((o) => o + 1)}
                  disabled={!canNextTeam}
                  aria-label="Next team members"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:border-blue-500/40 hover:text-white disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <Link
                  to="/team"
                  className="ml-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-400 transition-colors hover:text-blue-300"
                >
                  <span>All 65 Members</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </SlideReveal>

            <SlideReveal direction="right" delay={0.08} className="grid gap-5 sm:grid-cols-3 lg:col-span-8">
              {visibleMembers.map((member) => (
                <article
                  key={member.id}
                  className="aivera-card group overflow-hidden rounded-xl"
                >
                  <ImagePlaceholder
                    originalPath={member.originalImagePath}
                    src={member.imageSrc}
                    label={member.name}
                    aspectClass="aspect-square"
                    objectPositionClass="object-top"
                    compact
                  />
                  <div className="flex items-end justify-between gap-2 p-4">
                    <div>
                      <h3 className="font-display text-sm font-medium text-white transition-colors duration-200 group-hover:text-blue-400">
                        {member.name}
                      </h3>
                      <p className="mt-0.5 text-[11px] text-zinc-400">
                        {member.role ?? member.department}
                      </p>
                    </div>
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} on LinkedIn`}
                      className="text-zinc-400 transition-colors hover:text-blue-400"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </SlideReveal>
          </div>
        </div>
      </section>

      {/* 6. MINIMALIST NUMBERED CARDS — Featured Achievements */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="typo-eyebrow">Milestones</span>
            <h2 className="typo-section-display mt-3 text-white">
              The Achievements That Define Our Flight
            </h2>
            <p className="typo-body mx-auto mt-3 max-w-[60ch] text-zinc-400">
              Consistent podium finishes across SAE DDC, SAE ADDC, Boeing IIT National
              Aeromodelling, and Bharat Mobility Expo.
            </p>
          </Reveal>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
            className="mt-12 grid gap-6 md:grid-cols-3"
          >
            {featuredAchievements.map((item, idx) => (
              <motion.div
                key={item.id}
                variants={{
                  hidden: { opacity: 0, y: 28 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, ease: APPLE_EASE },
                  },
                }}
              >
                <article className="aivera-card group flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-7 w-7 items-center justify-center rounded border border-blue-500/30 bg-blue-600/15 font-mono text-xs text-blue-400">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {item.badge && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-blue-500/30 bg-blue-600/15 px-2.5 py-0.5 font-mono text-[11px] text-blue-300">
                          <Trophy className="h-3 w-3" />
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display mt-6 text-lg font-medium text-white transition-colors duration-200 group-hover:text-blue-400">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-4 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/[0.06] pt-4">
                    <Link
                      to="/achievements"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 transition-colors hover:text-blue-300"
                    >
                      <span>View all 27 achievements</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 7. SPONSORS */}
      <section id="sponsors" className="border-t border-white/[0.06] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <span className="typo-eyebrow">{homeData.sponsors.title}</span>
            <p className="mt-2 text-sm text-zinc-400">{homeData.sponsors.subtitle}</p>
          </Reveal>

          <div className="sponsors-marquee-wrapper relative mt-8 overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#020409] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#020409] to-transparent" />

            <div className="sponsors-marquee-track flex w-max gap-4">
              {[...homeData.sponsors.items, ...homeData.sponsors.items].map((sponsor, idx) => (
                <div
                  key={`${sponsor.id}-${idx}`}
                  className="aivera-card group w-40 shrink-0 overflow-hidden rounded-xl p-2 sm:w-44"
                >
                  <ImagePlaceholder
                    originalPath={sponsor.originalImagePath}
                    src={sponsor.imageSrc}
                    label={sponsor.name}
                    aspectClass="aspect-[4/3]"
                    fit="contain"
                    compact
                    className="rounded-lg bg-white/95 p-3"
                  />
                  <p className="mt-2 text-center font-mono text-[11px] font-medium text-zinc-300">
                    {sponsor.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. 21-SLIDE GALLERY */}
      <section id="gallery" className="relative border-t border-white/[0.06] py-24 sm:py-28">
        <div
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
          onMouseEnter={() => setGalleryPaused(true)}
          onMouseLeave={() => setGalleryPaused(false)}
          onFocusCapture={() => setGalleryPaused(true)}
          onBlurCapture={() => setGalleryPaused(false)}
        >
            <Reveal className="mx-auto max-w-2xl text-center">
              <span className="typo-eyebrow">Flight Archive</span>
              <h2 className="typo-section-display mt-2 text-white">
                {homeData.gallery.title}
              </h2>
              <p className="typo-body mx-auto mt-2 max-w-[60ch] text-zinc-400">
                {homeData.gallery.subtitle}
              </p>

              
            </Reveal>

            <div className="mt-8 aivera-card group overflow-hidden rounded-2xl p-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.4, ease: APPLE_EASE }}
                >
                  <ImagePlaceholder
                    originalPath={currentSlide.originalImagePath}
                    src={currentSlide.imageSrc}
                    label={currentSlide.label}
                    aspectClass="aspect-[16/9] max-h-[500px] w-full"
                    className="rounded-xl"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5">
              {homeData.gallery.items.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setGalleryIndex(idx)}
                  aria-label={`View gallery slide ${slide.slideNumber}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === galleryIndex
                      ? 'w-7 bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.9)]'
                      : 'w-1.5 bg-zinc-700 hover:bg-zinc-500'
                  }`}
                />
              ))}
            </div>

            <div className="mt-6 flex items-center justify-center gap-3">
                <span className="font-mono text-xs text-zinc-500">
                  {String(galleryIndex + 1).padStart(2, '0')} / {totalSlides}
                </span>
                <button
                  type="button"
                  onClick={() => setGalleryIndex((i) => (i - 1 + totalSlides) % totalSlides)}
                  aria-label="Previous gallery slide"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:border-blue-500/40 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryIndex((i) => (i + 1) % totalSlides)}
                  aria-label="Next gallery slide"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:border-blue-500/40 hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
          </div>
      </section>

      {/* 9. FAQ / VERIFIED CLUB POLICIES ACCORDION */}
      <section className="relative border-t border-white/[0.06] py-24 sm:py-32">
        <div className="pointer-events-none absolute inset-0 section-blue-aura" />

        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <span className="typo-eyebrow">FAQ &amp; Policies</span>
            <h2 className="typo-section-display mt-3 text-white">
              Frequently Asked Questions
            </h2>
            <p className="typo-body mx-auto mt-3 max-w-[60ch] text-zinc-400">
              Verified membership, workshop kit, and policy details from AeroClub Nitte.
            </p>
          </Reveal>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.14,
                },
              },
            }}
            className="mt-12 space-y-3"
          >
            {verifiedPolicyFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <motion.div
                  key={faq.question}
                  variants={{
                    hidden: { opacity: 0, y: 22 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.55, ease: APPLE_EASE },
                    },
                  }}
                  className="aivera-card overflow-hidden rounded-xl"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="font-display text-sm font-medium text-white">
                      {faq.question}
                    </span>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded border border-white/10 bg-white/[0.03] text-zinc-400">
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/[0.06] px-6 py-4 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Video Lightbox Modal */}
      <AnimatePresence>
        {videoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVideoOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="AeroClub Nitte showcase video"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-blue-500/30 bg-black"
            >
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Close video"
                className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white hover:bg-blue-600/40"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="aspect-video w-full">
                <iframe
                  title="AeroClub Nitte Showcase"
                  src={`https://www.youtube.com/embed/${homeData.hero.videoEmbedId}?autoplay=1`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
