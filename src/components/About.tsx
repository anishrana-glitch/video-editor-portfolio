import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-t border-[#F4F1EA]/10 bg-[#111216] py-12 sm:py-16 md:py-22 lg:py-26"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-0 h-72 w-72 rounded-full bg-[#4BB4C0]/8 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4" direction="left">
            <p className="text-[11px] tracking-[0.22em] text-[#E5A952] uppercase">
              02 &mdash; About
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-serif text-3xl leading-[1.02] font-normal tracking-[-0.02em] text-[#F4F1EA] sm:text-4xl md:text-5xl"
            >
              Every frame should feel intentional.
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-8" delay={0.08}>
            <div className="flex flex-col gap-4 sm:gap-5">
              <p className="font-serif text-xl leading-[1.32] font-normal text-[#F4F1EA]/95 sm:text-[1.65rem] md:text-[1.9rem]">
                {siteConfig.about.paragraphs[0]}
              </p>
              <p className="max-w-2xl text-sm leading-relaxed text-[#98979A] sm:text-base">
                {siteConfig.about.paragraphs[1]}
              </p>
            </div>

            <div className="mt-8 border-t border-[#F4F1EA]/12 sm:mt-10">
              {siteConfig.about.highlights.map((item, idx) => (
                <motion.div
                  key={item.primary}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex flex-col justify-between gap-1 border-b border-[#F4F1EA]/10 py-3.5 transition-colors hover:border-[#E5A952]/35 sm:flex-row sm:items-baseline sm:py-4"
                >
                  <span className="font-serif text-xl tracking-[-0.01em] text-[#F4F1EA] transition-colors group-hover:text-[#E5A952] sm:text-2xl md:text-[1.75rem]">
                    {item.primary}
                  </span>
                  <span className="text-[11px] tracking-[0.18em] text-[#4BB4C0] uppercase">
                    {item.secondary}
                  </span>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
