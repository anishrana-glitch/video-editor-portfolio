import { siteConfig } from '../data/siteConfig';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#F4F1EA]/10 bg-[#09090C] py-7 sm:py-9">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-6 md:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium tracking-[0.2em] text-[#F4F1EA] uppercase">
              {siteConfig.name}
            </span>
            <span className="text-xs text-[#98979A]">{siteConfig.footer.roleSubtitle}</span>
          </div>

          <div className="flex items-center justify-between gap-8 sm:justify-end">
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

        <div className="mt-6 border-t border-[#F4F1EA]/10 pt-5 text-center">
          <p className="text-xs text-[#98979A]">
            Made with <span aria-label="love">❤️</span> by{' '}
            <a
              href="https://www.linkedin.com/in/anish-rana-4790a8262"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#F4F1EA] underline decoration-[#E5A952]/50 underline-offset-4 transition-colors hover:text-[#E5A952]"
            >
              Anish Rana
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
