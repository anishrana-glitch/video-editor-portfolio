import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.emailAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts; mailto remains active
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-[#F4F1EA]/10 bg-[#111216] py-12 sm:py-16 md:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-10 h-80 w-80 rounded-full bg-[#E5A952]/8 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#4BB4C0]/8 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-6 md:px-10 lg:px-14">
        <Reveal>
          <p className="text-[11px] tracking-[0.22em] text-[#E5A952] uppercase">
            06 &mdash; Contact
          </p>

          <h2
            id="contact-heading"
            className="mt-4 font-serif text-[2.5rem] leading-[0.94] font-normal tracking-[-0.025em] text-[#F4F1EA] sm:mt-5 sm:text-6xl md:text-7xl lg:text-[5rem]"
          >
            {siteConfig.contact.headlineLines.map((line, i) => (
              <span
                key={line}
                className={`block ${i === 2 ? 'text-[#E5A952]' : 'text-[#F4F1EA]'}`}
              >
                {line}
              </span>
            ))}
          </h2>

          <div className="mt-6 flex flex-col justify-between gap-5 border-b border-[#F4F1EA]/12 pb-8 sm:mt-8 md:flex-row md:items-end md:pb-10">
            <p className="max-w-md text-sm leading-relaxed text-[#E2DDD4] sm:text-base md:text-lg">
              {siteConfig.contact.supportingText}
            </p>

            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <a
                href={`mailto:${siteConfig.contact.emailAddress}`}
                className="group inline-flex items-center gap-2.5 border border-[#E5A952] bg-[#E5A952] px-4 py-2 text-xs font-medium tracking-[0.16em] text-[#09090C] uppercase transition-all duration-300 hover:bg-[#F4F1EA]"
              >
                <span>Start a conversation</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </a>

              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                className="border border-[#F4F1EA]/18 px-3.5 py-2 text-xs tracking-[0.14em] text-[#F4F1EA] uppercase transition-colors hover:border-[#4BB4C0] hover:text-[#4BB4C0]"
              >
                {copied ? 'Email copied' : 'Copy email'}
              </button>
            </div>
          </div>

          {/* Direct Channels Ledger */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.contact.links.map((item, idx) => (
              <motion.a
                key={item.id}
                href={item.href}
                target={item.isExternal ? '_blank' : undefined}
                rel={item.isExternal ? 'noopener noreferrer' : undefined}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group flex flex-col justify-between gap-2 border-b border-[#F4F1EA]/10 py-4 transition-colors hover:border-[#E5A952]/50 sm:py-5 sm:pr-6"
              >
                <span className="text-[11px] tracking-[0.2em] text-[#E5A952] uppercase">
                  {item.label}
                </span>
                <span className="flex items-center justify-between text-sm text-[#F4F1EA] transition-colors group-hover:text-[#4BB4C0]">
                  <span className="truncate">{item.displayValue}</span>
                  <span
                    aria-hidden="true"
                    className="ml-2 inline-block text-xs text-[#98979A] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4BB4C0]"
                  >
                    &#8599;
                  </span>
                </span>
              </motion.a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
