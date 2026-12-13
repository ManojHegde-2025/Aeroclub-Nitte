import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { siteConfig } from '../../data/siteConfig';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (to: string) => {
    setMobileOpen(false);
    if (to === '/#gallery') {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 backdrop-blur-xl ${
        scrolled
          ? 'border-white/[0.09] bg-[#020409]/90 shadow-[0_8px_32px_-12px_rgba(2,4,9,0.85)]'
          : 'border-white/[0.05] bg-[#020409]/65'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link to="/" className="group flex items-center gap-2.5">
          <img
            src="/images/home/aeroclub-logo.png"
            alt="AeroClub Nitte Logo"
            className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-display text-sm font-bold tracking-[-0.02em] text-[#f8fafc] transition-colors duration-200 group-hover:text-blue-400 sm:text-base">
            AEROCLUB <span className="typo-gradient-accent">NITTE</span>
          </span>
        </Link>

        {/* Centered Minimalist Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {siteConfig.navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative px-3 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="header-nav-active"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full bg-blue-400"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Electric-Blue CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={siteConfig.registrationLinks.primary.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-md bg-blue-600 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white shadow-[0_0_20px_-4px_rgba(37,99,235,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-[0_0_28px_-2px_rgba(59,130,246,0.85)] sm:inline-flex"
          >
            <span>{siteConfig.registrationLinks.primary.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:border-blue-500/40 hover:text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.06] bg-[#020409]/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {siteConfig.navItems.map((item) => {
              if (item.to === '/#gallery') {
                return (
                  <button
                    key={item.to}
                    type="button"
                    onClick={() => handleNavClick(item.to)}
                    className="rounded-md px-3 py-2 text-left text-sm font-medium text-zinc-400 transition hover:bg-white/[0.04] hover:text-white"
                  >
                    {item.label}
                  </button>
                );
              }
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-2 text-sm font-medium transition ${
                      isActive
                        ? 'bg-blue-600/15 text-white'
                        : 'text-zinc-400 hover:bg-white/[0.04] hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
            <a
              href={siteConfig.registrationLinks.primary.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-md bg-blue-600 px-4 py-2 text-xs font-semibold tracking-wide text-white"
            >
              <span>{siteConfig.registrationLinks.primary.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
