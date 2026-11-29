import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function Experience() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-[#F4F1EA]/10 bg-[#09090C] py-12 sm:py-16 md:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="mb-8 md:mb-12">
            <p className="text-[11px] tracking-[0.22em] text-[#E5A952] uppercase">
              05 &mdash; Experience
            </p>
            <h2
              id="experience-heading"
              className="mt-3 font-serif text-3xl leading-[1.02] font-normal tracking-[-0.02em] text-[#F4F1EA] sm:text-4xl md:text-5xl"
            >
              Leadership &amp; Freelance Practice
            </h2>
          </div>
        </Reveal>

        <div className="border-t border-[#F4F1EA]/12">
          {siteConfig.experience.map((item, idx) => (
            <Reveal key={item.role} delay={idx * 0.08}>
              <article className="grid grid-cols-1 gap-5 border-b border-[#F4F1EA]/12 py-8 sm:py-10 md:py-12 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-5">
                  <p className="text-[11px] tracking-[0.2em] text-[#4BB4C0] uppercase tabular-nums">
                    {item.period}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-normal tracking-[-0.01em] text-[#F4F1EA] sm:text-3xl md:text-4xl">
                    {item.role}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm">
                    <span className="font-medium text-[#E5A952]">{item.organization}</span>
                    {item.organizationUrl && item.organizationHandle && (
                      <a
                        href={item.organizationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[#98979A] underline decoration-[#F4F1EA]/25 underline-offset-4 transition-colors hover:text-[#F4F1EA]"
                      >
                        ({item.organizationHandle} &#8599;)
                      </a>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <ul className="flex flex-col gap-2.5 sm:gap-3">
                    {item.bullets.map((bullet, bulletIdx) => (
                      <motion.li
                        key={bullet}
                        initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.4,
                          delay: bulletIdx * 0.04,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#E2DDD4]/90"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-px w-3 shrink-0 bg-[#E5A952]/70"
                        />
                        <span>{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
