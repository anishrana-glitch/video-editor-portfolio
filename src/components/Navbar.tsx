import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';

const NAV_ITEMS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled || mobileMenuOpen
            ? 'border-b border-[#F4F1EA]/10 bg-[#09090C]/90 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-[#09090C]/80 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between px-5 sm:px-6 md:h-18 md:px-10 lg:px-14">
          <a
            href="#top"
            onClick={() => setMobileMenuOpen(false)}
            className="group inline-flex items-center gap-2.5 text-xs font-medium tracking-[0.2em] text-[#F4F1EA] uppercase transition-opacity hover:opacity-85 sm:text-[13px]"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#E5A952] transition-transform duration-300 group-hover:scale-125"
            />
            <span>{siteConfig.wordmark}</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-1 text-xs tracking-[0.16em] text-[#98979A] uppercase transition-colors duration-200 hover:text-[#F4F1EA]"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-[#E5A952] to-[#4BB4C0] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex items-center gap-2 py-1 text-xs tracking-[0.16em] text-[#F4F1EA] uppercase md:hidden"
          >
            <span>{mobileMenuOpen ? 'Close' : 'Menu'}</span>
            <span className="flex w-4 flex-col gap-1" aria-hidden="true">
              <span
                className={`h-px w-full bg-[#E5A952] transition-transform duration-200 ${
                  mobileMenuOpen ? 'translate-y-[2.5px] rotate-45' : ''
                }`}
              />
              <span
                className={`h-px w-full bg-[#F4F1EA] transition-transform duration-200 ${
                  mobileMenuOpen ? '-translate-y-[2.5px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>

        {/* Animated cinema timeline scroll progress rule */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="h-[1.5px] origin-left bg-gradient-to-r from-[#E5A952] via-[#C87941] to-[#4BB4C0] opacity-75"
          />
        )}
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#09090C]/98 px-5 pt-22 pb-8 backdrop-blur-lg md:hidden"
          >
            <nav aria-label="Mobile navigation links" className="flex flex-col border-t border-[#F4F1EA]/10">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-baseline justify-between border-b border-[#F4F1EA]/10 py-4 font-serif text-3xl tracking-[-0.01em] text-[#F4F1EA] transition-colors hover:text-[#E5A952]"
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-xs tracking-[0.18em] text-[#E5A952] tabular-nums">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-3 border-t border-[#F4F1EA]/10 pt-5">
              <p className="text-[11px] tracking-[0.18em] text-[#98979A] uppercase">Direct Contact</p>
              <a
                href={`mailto:${siteConfig.contact.emailAddress}`}
                className="text-sm text-[#E5A952] transition-colors hover:text-[#F4F1EA]"
              >
                {siteConfig.contact.emailAddress}
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="text-sm text-[#4BB4C0] transition-colors hover:text-[#F4F1EA]"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
