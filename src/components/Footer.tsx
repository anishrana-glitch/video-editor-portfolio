import { siteConfig } from '../data/siteConfig';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#F4F1EA]/10 bg-[#09090C] py-7 sm:py-9">
      <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-5 px-5 sm:px-6 md:flex-row md:items-center md:px-10 lg:px-14">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium tracking-[0.2em] text-[#F4F1EA] uppercase">
            {siteConfig.name}
          </span>
          <span className="text-xs text-[#98979A]">{siteConfig.footer.roleSubtitle}</span>
        </div>

        <nav aria-label="Footer social links" className="flex flex-wrap items-center gap-5 sm:gap-6">
          {siteConfig.contact.links.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target={item.isExternal ? '_blank' : undefined}
              rel={item.isExternal ? 'noopener noreferrer' : undefined}
              className="text-xs tracking-[0.14em] text-[#98979A] uppercase transition-colors hover:text-[#E5A952]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-between gap-8 md:justify-end">
          <span className="text-xs text-[#98979A] tabular-nums">
            &copy; {siteConfig.footer.year} {siteConfig.name}
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 border border-[#F4F1EA]/15 px-3 py-1 text-xs tracking-[0.16em] text-[#E5A952] uppercase transition-colors hover:border-[#E5A952] hover:bg-[#E5A952] hover:text-[#09090C]"
          >
            <span>Top</span>
            <span aria-hidden="true">&uarr;</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
