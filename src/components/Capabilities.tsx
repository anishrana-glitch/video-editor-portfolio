import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from './Reveal';

const TOOL_STACK = [
  {
    name: 'DaVinci Resolve',
    focus: 'Color Grading, Finishing & Sound',
    accent: 'border-[#E5A952]/40 bg-[#E5A952]/10 text-[#E5A952]',
  },
  {
    name: 'CapCut',
    focus: 'Short-Form Rhythm & Fast Turnaround',
    accent: 'border-[#4BB4C0]/40 bg-[#4BB4C0]/10 text-[#4BB4C0]',
  },
];

export function Capabilities() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-t border-[#F4F1EA]/10 bg-[#09090C] py-12 sm:py-16 md:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5" direction="left">
            <p className="text-[11px] tracking-[0.22em] text-[#E5A952] uppercase">
              03 &mdash; Capabilities &amp; Tools
            </p>
            <h2
              id="capabilities-heading"
              className="mt-3 font-serif text-3xl leading-[1.02] font-normal tracking-[-0.02em] text-[#F4F1EA] sm:text-4xl md:text-5xl"
            >
              Post-Production &amp; Craft
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#98979A]">
              End-to-end editorial execution across rhythm, structure, sound, color, and delivery.
            </p>

            {/* Primary Editing Tools */}
            <div className="mt-6 flex flex-col gap-3 sm:mt-8">
              <p className="text-[10px] tracking-[0.2em] text-[#98979A] uppercase">
                Primary Editing Software
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {TOOL_STACK.map((tool) => (
                  <motion.div
                    key={tool.name}
                    whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-between border border-[#F4F1EA]/12 bg-[#111216] px-4 py-3"
                  >
                    <div>
                      <p className="font-serif text-xl text-[#F4F1EA]">{tool.name}</p>
                      <p className="text-xs text-[#98979A]">{tool.focus}</p>
                    </div>
                    <span
                      className={`border px-2 py-0.5 text-[10px] tracking-[0.14em] uppercase ${tool.accent}`}
                    >
                      Pro
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <ul className="border-t border-[#F4F1EA]/12">
              {siteConfig.capabilities.map((capability, index) => (
                <motion.li
                  key={capability}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.045,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative flex items-baseline justify-between border-b border-[#F4F1EA]/10 py-3.5 transition-colors duration-200 hover:border-[#E5A952]/40 sm:py-4.5"
                >
                  <span className="font-serif text-xl tracking-[-0.01em] text-[#E2DDD4] transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#E5A952] sm:text-2xl md:text-[1.75rem]">
                    {capability}
                  </span>
                  <span className="text-[11px] tracking-[0.2em] text-[#98979A] tabular-nums transition-colors group-hover:text-[#4BB4C0]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
