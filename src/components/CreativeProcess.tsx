import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function CreativeProcess() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-t border-[#F4F1EA]/10 bg-[#111216] py-12 sm:py-16 md:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-[#F4F1EA]/12 pb-6 md:flex-row md:items-end md:pb-8">
            <div>
              <p className="text-[11px] tracking-[0.22em] text-[#E5A952] uppercase">
                04 &mdash; Creative Process
              </p>
              <h2
                id="process-heading"
                className="mt-3 font-serif text-3xl leading-[1.02] font-normal tracking-[-0.02em] text-[#F4F1EA] sm:text-4xl md:text-5xl"
              >
                From Raw Footage to Final Cut
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#98979A] sm:text-sm">
              A disciplined five-stage editorial workflow built for clarity, pacing, and narrative
              cohesion.
            </p>
          </div>
        </Reveal>

        <ol className="relative mt-8 grid grid-cols-1 gap-5 sm:gap-6 md:mt-12 md:grid-cols-5 md:gap-5 lg:gap-7">
          {!prefersReducedMotion ? (
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute top-[11px] right-0 left-0 hidden h-[1.5px] origin-left bg-gradient-to-r from-[#E5A952] via-[#C87941] to-[#4BB4C0] opacity-55 md:block"
            />
          ) : (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-[11px] right-0 left-0 hidden h-[1.5px] bg-[#E5A952]/35 md:block"
            />
          )}

          {siteConfig.process.map((step, idx) => (
            <motion.li
              key={step.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex flex-col border-l border-[#E5A952]/35 pl-4 md:border-l-0 md:pl-0"
            >
              <div className="flex items-center gap-3 md:mb-5">
                <span className="relative z-10 inline-flex items-center bg-[#111216] pr-2 text-xs font-medium tracking-[0.2em] text-[#E5A952] tabular-nums">
                  {step.number}
                </span>
              </div>

              <h3 className="mt-1.5 text-xs font-medium tracking-[0.18em] text-[#F4F1EA] uppercase md:mt-0">
                {step.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#98979A] sm:text-sm">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
