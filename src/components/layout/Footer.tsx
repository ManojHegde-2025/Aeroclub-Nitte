import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../ui/MotionPrimitives';
import { siteConfig } from '../../data/siteConfig';

export function Footer() {
  const activeContacts = siteConfig.contacts[siteConfig.contacts.activeProfile];

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] footer-horizon-glow pt-20 pb-12">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/35 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top CTA & Multi-column Links */}
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left CTA Block */}
          <Reveal className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#f8fafc] sm:text-3xl">
              Build, Fly &amp; Innovate With{' '}
              <span className="typo-gradient-accent">{siteConfig.name}</span>
            </h2>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-[#94a3b8] sm:text-sm">
              {siteConfig.tagline} {siteConfig.address}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.registrationLinks.primary.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-[0_0_24px_-4px_rgba(37,99,235,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-[0_0_30px_-2px_rgba(59,130,246,0.8)]"
              >
                <span>{siteConfig.registrationLinks.primary.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold tracking-wide text-zinc-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/40 hover:text-white"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </Reveal>

          {/* Right Link Columns */}
          <Reveal delay={0.12} className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-7">
            <div>
              <h3 className="font-mono text-[11px] font-medium tracking-widest text-zinc-500 uppercase">
                Pages
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs font-medium text-zinc-400">
                {siteConfig.navItems.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="transition-colors duration-200 hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-medium tracking-widest text-zinc-500 uppercase">
                Contact
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-zinc-400">
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-medium text-zinc-300 transition-colors duration-200 hover:text-blue-400"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                {activeContacts.map((person) => (
                  <li key={person.phone}>
                    <span className="block font-mono text-[10px] text-zinc-500">{person.role}</span>
                    <span className="font-medium text-zinc-300">{person.name}</span>
                    <span className="block font-mono text-[11px] text-zinc-400">{person.phone}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-medium tracking-widest text-zinc-500 uppercase">
                Legal
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs font-medium text-zinc-400">
                {siteConfig.legalLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="transition-colors duration-200 hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-medium tracking-widest text-zinc-500 uppercase">
                Social
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs font-medium text-zinc-400">
                {siteConfig.socialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors duration-200 hover:text-white"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3 w-3 text-zinc-500" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Sub-footer copyright (pr-14 on sm+ keeps institution name clear of fixed scroll-to-top button) */}
        <Reveal delay={0.2} className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 font-mono text-xs text-zinc-500 sm:flex-row sm:pr-14">
          <p>{siteConfig.copyright}</p>
          <p>{siteConfig.institution}</p>
        </Reveal>
      </div>
    </footer>
  );
}
