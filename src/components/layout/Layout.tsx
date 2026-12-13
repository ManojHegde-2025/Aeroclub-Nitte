import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { Header } from './Header';
import { Footer } from './Footer';

export function Layout() {
  const { pathname, hash } = useLocation();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-aivera-canvas text-slate-100">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />

      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="fixed right-5 bottom-5 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-blue-500/35 bg-[#050a18]/90 text-blue-300 shadow-[0_0_24px_-4px_rgba(37,99,235,0.5)] backdrop-blur-md transition hover:border-blue-400 hover:bg-blue-600/20 hover:text-white"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
