import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Menu, Music, Pause, Sparkles, X } from 'lucide-react';

interface NavbarProps {
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  onOpenSurpriseNote: () => void;
}

const NAV_LINKS = [
  { id: 'began', label: 'How We Began' },
  { id: 'journey', label: 'Our Journey' },
  { id: 'memories', label: 'Memories' },
  { id: 'little-things', label: 'Little Things' },
  { id: 'letter', label: 'Love Letter' },
  { id: 'dreams', label: 'Our Future' },
  { id: 'surprise', label: 'Surprise' },
];

export const Navbar: React.FC<NavbarProps> = ({
  isMusicPlaying,
  onToggleMusic,
  onOpenSurpriseNote,
}) => {
  const [activeId, setActiveId] = useState<string>('began');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-22% 0px -55% 0px', threshold: [0.1, 0.3, 0.55] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#d4967c]/25 bg-[#fff8f5]/88 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          {/* Brand mark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 focus-visible:rounded-md focus-visible:ring-2 focus-visible:ring-[#9e3053] focus-visible:outline-none"
          >
            <Heart className="h-5 w-5 fill-[#9e3053] text-[#9e3053]" aria-hidden="true" />
            <span className="font-serif-romantic text-xl font-semibold tracking-wide text-[#5c162e]">
              Our Story ❤️
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Main sections" className="hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className={`relative cursor-pointer rounded-full px-3 py-1.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-[#9e3053] focus-visible:outline-none ${
                    isActive ? 'text-[#5c162e]' : 'text-[#6e3b4b] hover:text-[#5c162e]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#d4967c]/30 bg-[#f8dce1]/80"
                    />
                  )}
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right controls: Music Toggle + Love Note + Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenSurpriseNote}
              className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-[#d4967c]/40 bg-[#fdf0ed] px-3 py-1.5 text-xs font-medium text-[#7c223f] transition-all hover:bg-[#f8dce1] focus-visible:ring-2 focus-visible:ring-[#9e3053] focus-visible:outline-none sm:inline-flex"
              aria-label="Open a random surprise love note"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#b9755d]" aria-hidden="true" />
              <span>Love Note</span>
            </button>

            <button
              type="button"
              onClick={onToggleMusic}
              aria-pressed={isMusicPlaying}
              aria-label={
                isMusicPlaying
                  ? 'Pause Love Somebody by Rotimi'
                  : 'Play Love Somebody by Rotimi'
              }
              title="Love Somebody — Rotimi"
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all focus-visible:ring-2 focus-visible:ring-[#9e3053] focus-visible:outline-none ${
                isMusicPlaying
                  ? 'border-[#9e3053]/40 bg-[#5c162e] text-[#fff8f5] shadow-sm'
                  : 'border-[#d4967c]/45 bg-white/85 text-[#5c162e] hover:bg-[#fdf0ed]'
              }`}
            >
              {isMusicPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Love Somebody</span>
                  <span className="flex h-3 items-end gap-0.5" aria-hidden="true">
                    <span className="animate-music-bar h-3 w-0.5 rounded-full bg-[#f3d7c3]" />
                    <span
                      className="animate-music-bar h-2.5 w-0.5 rounded-full bg-[#f3d7c3]"
                      style={{ animationDelay: '0.25s' }}
                    />
                    <span
                      className="animate-music-bar h-3 w-0.5 rounded-full bg-[#f3d7c3]"
                      style={{ animationDelay: '0.5s' }}
                    />
                  </span>
                </>
              ) : (
                <>
                  <Music className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Our Song</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#d4967c]/35 bg-white/85 text-[#5c162e] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown nav */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              aria-label="Mobile sections"
              className="overflow-hidden border-t border-[#d4967c]/20 bg-[#fff8f5]/98 lg:hidden"
            >
              <div className="grid grid-cols-2 gap-2 px-4 py-4">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className={`cursor-pointer rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                      activeId === link.id
                        ? 'bg-[#5c162e] text-white'
                        : 'bg-[#fdf0ed] text-[#5c162e] hover:bg-[#f8dce1]'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Floating Surprise Love Note button */}
      <motion.button
        type="button"
        onClick={onOpenSurpriseNote}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Reveal a random surprise love message"
        className="fixed right-3.5 bottom-4 z-40 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#f3d7c3]/70 bg-gradient-to-r from-[#7c223f] to-[#b9755d] px-3.5 py-2.5 text-xs font-medium text-white shadow-[0_10px_30px_rgba(92,22,46,0.35)] focus-visible:ring-2 focus-visible:ring-[#9e3053] focus-visible:ring-offset-2 focus-visible:outline-none sm:right-6 sm:bottom-6 sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
      >
        <Sparkles className="h-3.5 w-3.5 text-[#f3d7c3] sm:h-4 sm:w-4" aria-hidden="true" />
        <span>Love Note</span>
      </motion.button>
    </>
  );
};
