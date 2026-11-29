import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeProps = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="top"
      className="relative flex min-h-0 flex-col justify-between overflow-hidden bg-[#09090C] pt-18 pb-6 sm:min-h-[84svh] sm:pt-22 sm:pb-8 md:min-h-[96svh] md:pt-26 md:pb-10"
    >
      {/* Opening Frame Atmospheric Backdrop + Cinema Amber/Teal Color Wash */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {siteConfig.hero.backgroundVideo ? (
          <video
            className="h-full w-full object-cover object-center opacity-55"
            src={siteConfig.hero.backgroundVideo}
            poster={siteConfig.hero.backgroundImage}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <motion.img
            src={siteConfig.hero.backgroundImage}
            alt=""
            fetchPriority="high"
            decoding="async"
            initial={prefersReducedMotion ? undefined : { scale: 1.04 }}
            animate={prefersReducedMotion ? undefined : { scale: 1 }}
            transition={{ duration: 14, ease: 'easeOut' }}
            className="h-full w-full object-cover object-center opacity-70"
          />
        )}

        {/* Subtle cinema color-grade radial washes (Warm Amber key + Cool Teal rim) */}
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#E5A952]/12 blur-[110px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#4BB4C0]/10 blur-[120px]" />

        {/* Layered cinema scrim for effortless typography contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090C]/92 via-[#09090C]/68 to-[#09090C]/42" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090C] via-transparent to-[#09090C]/65" />

        {/* Subtle 35mm film grain */}
        <div className="film-grain absolute inset-0 opacity-[0.035] mix-blend-overlay" />
      </div>

      {/* Main Editorial Title Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center px-5 py-6 sm:px-6 sm:py-10 md:px-10 lg:px-14">
        <div className="max-w-4xl">
          <motion.div
            {...fadeProps(0.05)}
            className="mb-3 inline-flex items-center gap-2.5 sm:mb-5"
          >
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[#E5A952]" />
            <p className="text-[11px] tracking-[0.2em] text-[#E5A952] uppercase md:text-xs">
              {siteConfig.hero.eyebrow}
            </p>
          </motion.div>

          <motion.h1 {...fadeProps(0.14)} className="flex flex-col gap-2.5 sm:gap-4">
            <span className="font-serif text-[2.95rem] leading-[0.92] font-normal tracking-[-0.025em] text-[#F4F1EA] sm:text-[4.6rem] md:text-[5.75rem] lg:text-[6.75rem]">
              {siteConfig.name}
            </span>
            <span className="max-w-2xl font-sans text-xs leading-relaxed font-medium tracking-[0.14em] text-[#F4F1EA]/90 uppercase sm:text-sm md:text-base">
              {siteConfig.hero.headline}
            </span>
          </motion.h1>

          <motion.div
            {...fadeProps(0.24)}
            className="mt-5 flex max-w-xl flex-col gap-3.5 border-l-2 border-[#E5A952]/60 pl-4 sm:mt-8 sm:gap-4 sm:pl-6"
          >
            <p className="text-sm leading-relaxed text-[#E2DDD4] sm:text-base md:text-[17px]">
              {siteConfig.hero.supportingText}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#98979A] sm:text-[13px]">
              <span>
                Video Editing Lead at{' '}
                <a
                  href={siteConfig.hero.startupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#E5A952] underline decoration-[#E5A952]/40 underline-offset-4 transition-colors hover:text-[#F4F1EA]"
                >
                  {siteConfig.hero.startupName}
                </a>
              </span>
              <span aria-hidden="true" className="text-[#F4F1EA]/25">
                /
              </span>
              <span className="inline-flex items-center gap-2 text-[#4BB4C0]">
                {siteConfig.tools.join(' and ')}
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Compact Bottom Opening Frame Rule */}
      <motion.div
        {...fadeProps(0.32)}
        className="relative z-10 mx-auto mt-4 w-full max-w-[1360px] px-5 sm:mt-0 sm:px-6 md:px-10 lg:px-14"
      >
        <div className="flex items-center justify-between gap-4 border-t border-[#F4F1EA]/12 pt-4">
          <a
            href="#work"
            className="group inline-flex items-center gap-2.5 text-[11px] tracking-[0.18em] text-[#98979A] uppercase transition-colors hover:text-[#F4F1EA]"
          >
            <motion.span
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="block h-4 w-[1.5px] bg-gradient-to-b from-[#E5A952] to-[#4BB4C0]"
            />
            <span>Watch Showcase Reel</span>
          </a>

          <a
            href="#contact"
            className="group inline-flex items-center gap-2 border border-[#E5A952]/35 bg-[#E5A952]/10 px-3.5 py-1.5 text-[11px] tracking-[0.16em] text-[#E5A952] uppercase transition-all duration-300 hover:border-[#E5A952] hover:bg-[#E5A952] hover:text-[#09090C]"
          >
            <span>Get in touch</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-x-0.5"
            >
              &rarr;
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
