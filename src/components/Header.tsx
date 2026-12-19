import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SparkMark } from './SparkMark';

export type EmmbrPage =
  | 'home'
  | 'about'
  | 'services'
  | 'skills'
  | 'projects'
  | 'playbooks'
  | 'contact';

interface HeaderProps {
  activePage: EmmbrPage;
  onNavigatePage: (page: EmmbrPage) => void;
}

export const Header: React.FC<HeaderProps> = ({ activePage, onNavigatePage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [overDarkHero, setOverDarkHero] = useState(true);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  useEffect(() => {
    const checkHeaderBackdrop = () => {
      const firstHero = document.querySelector('main section');
      if (!firstHero) {
        setOverDarkHero(false);
        return;
      }
      const rect = firstHero.getBoundingClientRect();
      setOverDarkHero(rect.bottom > 56);
    };

    const rafId = window.requestAnimationFrame(checkHeaderBackdrop);
    window.addEventListener('scroll', checkHeaderBackdrop, { passive: true });
    window.addEventListener('resize', checkHeaderBackdrop, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', checkHeaderBackdrop);
      window.removeEventListener('resize', checkHeaderBackdrop);
    };
  }, [activePage]);

  const handleNav = (page: EmmbrPage) => {
    setMobileMenuOpen(false);
    onNavigatePage(page);
  };

  const navItems: { label: string; page: EmmbrPage }[] = [
    { label: 'About', page: 'about' },
    { label: 'Services', page: 'services' },
    { label: 'Skills', page: 'skills' },
    { label: 'Projects', page: 'projects' },
    { label: 'Playbooks', page: 'playbooks' },
  ];

  return (
    <header className="fixed top-3 inset-x-4 sm:inset-x-6 lg:inset-x-8 max-w-7xl mx-auto z-40">
      <div
        className={`rounded-2xl transition-all duration-300 backdrop-saturate-150 ${
          overDarkHero
            ? 'backdrop-blur-[6px] bg-[linear-gradient(125deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.04)_48%,rgba(255,255,255,0.12)_100%)] text-white border border-white/50 shadow-[inset_0_1px_1px_rgba(255,255,255,0.85),inset_0_-1px_1px_rgba(255,255,255,0.22),0_12px_36px_rgba(6,8,28,0.25)]'
            : 'backdrop-blur-[8px] bg-[linear-gradient(125deg,rgba(255,255,255,0.34)_0%,rgba(255,255,255,0.14)_50%,rgba(255,255,255,0.28)_100%)] text-[#121438] border border-white/85 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),inset_0_-1px_1px_rgba(18,20,56,0.08),0_12px_32px_rgba(18,20,56,0.12)]'
        }`}
      >
        <div className="px-5 sm:px-7 h-16 md:h-18 flex items-center justify-between gap-8">
          {/* Zone 1: Left side icon + Rowshanara brand wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home');
            }}
            className={`inline-flex items-center gap-2.5 text-2xl font-display font-bold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6930] rounded transition-colors ${
              overDarkHero
                ? 'text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]'
                : 'text-[#121438]'
            }`}
          >
            <SparkMark className="w-6 h-6 text-[#FF6930] shrink-0 drop-shadow-none" />
            <span>Rowshanara</span>
          </a>

          {/* Zone 2: Clean single-line page links */}
          <nav
            aria-label="Primary navigation"
            className={`hidden md:flex items-center gap-7 text-sm font-medium ${
              overDarkHero
                ? 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]'
                : 'text-[#121438]/90'
            }`}
          >
            {navItems.map((item) => {
              const isActive = activePage === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleNav(item.page)}
                  className={`transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 cursor-pointer ${
                    isActive
                      ? 'text-[#FF6930] border-[#FF6930] font-semibold'
                      : overDarkHero
                      ? 'border-transparent hover:text-white hover:border-white/65'
                      : 'border-transparent hover:text-[#121438] hover:border-[#121438]/40'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Right side Hire Me CTA + mobile toggle */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className={`hidden md:inline-flex items-center justify-center px-5 py-2 text-sm font-semibold rounded-[40px] border transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'contact'
                  ? 'bg-[#FF6930] border-[#FF6930] text-white'
                  : overDarkHero
                  ? 'bg-white/10 border-white/60 text-white hover:bg-[#FF6930] hover:border-[#FF6930] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]'
                  : 'bg-white/25 border-[#FF6930] text-[#FF6930] hover:bg-[#FF6930] hover:text-white'
              }`}
            >
              Hire Me
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border transition-colors cursor-pointer ${
                overDarkHero
                  ? 'border-white/50 bg-white/10 text-white hover:bg-[#FF6930] hover:border-[#FF6930]'
                  : 'border-[#121438]/20 bg-white/30 text-[#121438] hover:bg-[#FF6930] hover:text-white hover:border-[#FF6930]'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden mt-2 rounded-2xl border backdrop-blur-md px-6 py-5 space-y-2 shadow-[0_16px_40px_rgba(8,10,32,0.3)] ${
            overDarkHero
              ? 'border-white/40 bg-[#121438]/55 text-white'
              : 'border-white/80 bg-white/65 text-[#121438]'
          }`}
        >
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`block w-full text-left py-2.5 text-base font-medium cursor-pointer ${
              activePage === 'home'
                ? 'text-[#FF6930]'
                : overDarkHero
                ? 'text-white'
                : 'text-[#121438]'
            }`}
          >
            Home
          </button>
          {navItems.map((item) => (
            <button
              key={item.page}
              type="button"
              onClick={() => handleNav(item.page)}
              className={`block w-full text-left py-2.5 text-base font-medium cursor-pointer ${
                activePage === item.page
                  ? 'text-[#FF6930]'
                  : overDarkHero
                  ? 'text-white'
                  : 'text-[#121438]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 border-t border-white/20">
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#FF6930] hover:bg-[#121438] rounded-[40px] transition-colors cursor-pointer"
            >
              Hire Me
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
