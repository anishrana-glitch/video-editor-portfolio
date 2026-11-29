import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import type { Project } from '../types/portfolio';
import { getVideoSources } from '../utils/videoFormat';

interface ProjectGalleryProps {
  projects: Project[];
  onSelectProject: (project: Project, triggerElement: HTMLButtonElement | null) => void;
  isModalOpen: boolean;
}

export function ProjectGallery({
  projects,
  onSelectProject,
  isModalOpen,
}: ProjectGalleryProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const prefersReducedMotion = useReducedMotion();
  const isSectionInView = useInView(containerRef, { amount: 0.25 });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [playingStates, setPlayingStates] = useState<Record<string, boolean>>({});
  const [loadedFrames, setLoadedFrames] = useState<Record<string, boolean>>({});
  const [progressById, setProgressById] = useState<Record<string, number>>({});
  const [videoErrors, setVideoErrors] = useState<Record<string, boolean>>({});

  const scrollToSlide = useCallback(
    (index: number) => {
      if (projects.length === 0) return;
      const clamped = ((index % projects.length) + projects.length) % projects.length;
      setActiveIndex(clamped);

      const track = trackRef.current;
      const targetSlide = slideRefs.current[clamped];
      if (track && targetSlide) {
        const targetLeft =
          targetSlide.offsetLeft - (track.clientWidth - targetSlide.clientWidth) / 2;
        if (typeof track.scrollTo === 'function') {
          track.scrollTo({
            left: Math.max(0, targetLeft),
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
          });
        }
      }
    },
    [prefersReducedMotion, projects.length],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track || projects.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestIdx = -1;
        let bestRatio = 0;

        entries.forEach((entry) => {
          const idxAttr = entry.target.getAttribute('data-slide-index');
          if (idxAttr === null) return;
          const idx = Number(idxAttr);
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            bestRatio = entry.intersectionRatio;
            bestIdx = idx;
          }
        });

        if (bestIdx >= 0 && bestRatio >= 0.52) {
          setActiveIndex((prev) => (prev === bestIdx ? prev : bestIdx));
        }
      },
      {
        root: track,
        threshold: [0.52, 0.75, 0.9],
      },
    );

    slideRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [projects]);

  useEffect(() => {
    videoRefs.current.forEach((videoEl, idx) => {
      if (!videoEl) return;
      const project = projects[idx];
      if (!project) return;

      videoEl.muted = isMuted;

      if (idx === activeIndex && isSectionInView && !isModalOpen && !videoErrors[project.id]) {
        const playPromise = videoEl.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            // Gracefully stay paused if browser blocks playback before interaction
          });
        }
      } else {
        videoEl.pause();
      }
    });
  }, [activeIndex, isModalOpen, isMuted, isSectionInView, projects, videoErrors]);

  if (projects.length === 0) {
    return (
      <div className="border-t border-[#F4F1EA]/10 py-10 md:py-14">
        <p className="font-serif text-2xl text-[#F4F1EA] sm:text-3xl">
          Selected work is currently being curated.
        </p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      {/* Carousel Top Status & Controls Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-y border-[#F4F1EA]/10 py-3">
        <div className="flex items-center gap-3 text-[11px] tracking-[0.16em] uppercase">
          <span className="inline-flex items-center gap-1.5 text-[#E5A952]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E5A952]" />
            <span>Auto-Reel</span>
          </span>
          <span className="text-[#98979A] tabular-nums">
            {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
          <span className="hidden text-[#98979A] sm:inline">
            · Swipe or use arrows to auto-play sequentially
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setAutoAdvance((prev) => !prev)}
            aria-pressed={autoAdvance}
            className={`border px-2.5 py-1 text-[10px] tracking-[0.15em] uppercase transition-colors ${
              autoAdvance
                ? 'border-[#4BB4C0]/50 bg-[#4BB4C0]/12 text-[#4BB4C0]'
                : 'border-[#F4F1EA]/15 text-[#98979A] hover:text-[#F4F1EA]'
            }`}
          >
            {autoAdvance ? 'Auto-Next On' : 'Auto-Next Off'}
          </button>

          <button
            type="button"
            onClick={() => setIsMuted((prev) => !prev)}
            aria-label={isMuted ? 'Unmute carousel preview' : 'Mute carousel preview'}
            className="border border-[#F4F1EA]/15 bg-[#111216] px-2.5 py-1 text-[10px] tracking-[0.15em] text-[#F4F1EA] uppercase transition-colors hover:border-[#E5A952]/60 hover:text-[#E5A952]"
          >
            {isMuted ? 'Sound Off' : 'Sound On'}
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              aria-label="Previous showcase video"
              className="flex h-8 w-8 items-center justify-center border border-[#F4F1EA]/15 bg-[#111216] text-xs text-[#F4F1EA] transition-colors hover:border-[#E5A952] hover:text-[#E5A952]"
            >
              &larr;
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              aria-label="Next showcase video"
              className="flex h-8 w-8 items-center justify-center border border-[#F4F1EA]/15 bg-[#111216] text-xs text-[#F4F1EA] transition-colors hover:border-[#E5A952] hover:text-[#E5A952]"
            >
              &rarr;
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Snap-Scroll Showcase Track */}
      <div
        ref={trackRef}
        role="region"
        aria-label="Horizontal video showcase"
        className="no-scrollbar flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto pb-2 sm:gap-6"
      >
        {projects.map((project, idx) => {
          const isActive = idx === activeIndex;
          const isPlaying = Boolean(playingStates[project.id]);
          const progress = progressById[project.id] ?? 0;
          const hasError = Boolean(videoErrors[project.id]);

          return (
            <motion.article
              key={project.id}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              data-slide-index={idx}
              initial={prefersReducedMotion ? false : { opacity: 0.85, scale: 0.98 }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      opacity: isActive ? 1 : 0.62,
                      scale: isActive ? 1 : 0.975,
                    }
              }
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative flex w-[88vw] shrink-0 snap-center flex-col overflow-hidden border transition-colors duration-300 sm:w-[74vw] md:w-[640px] lg:w-[760px] ${
                isActive
                  ? 'border-[#E5A952]/55 bg-[#111216] shadow-[0_14px_45px_-20px_rgba(229,169,82,0.28)]'
                  : 'border-[#F4F1EA]/10 bg-[#0E0F13]'
              }`}
            >
              {/* Video Frame */}
              <div
                style={
                  Math.abs(project.displayRotation ?? 0) === 90
                    ? { containerType: 'size' }
                    : undefined
                }
                className="relative aspect-video w-full overflow-hidden bg-[#050507]"
              >
                {!hasError ? (
                  (() => {
                    const sources = getVideoSources(project.video);
                    const rotation = project.displayRotation ?? 0;
                    const isQuarterTurn = Math.abs(rotation) === 90;
                    const frameLoaded = Boolean(loadedFrames[project.id]);

                    return (
                      <>
                        {isQuarterTurn && !frameLoaded && project.thumbnail && (
                          <img
                            src={project.thumbnail}
                            alt=""
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                          />
                        )}
                        <video
                          key={project.video}
                          ref={(el) => {
                            videoRefs.current[idx] = el;
                          }}
                          poster={isQuarterTurn ? undefined : project.thumbnail}
                          muted={isMuted}
                          playsInline
                          preload={Math.abs(idx - activeIndex) <= 1 ? 'auto' : 'metadata'}
                          onClick={() => scrollToSlide(idx)}
                          onLoadedData={() =>
                            setLoadedFrames((prev) => ({ ...prev, [project.id]: true }))
                          }
                          onPlay={() =>
                            setPlayingStates((prev) => ({ ...prev, [project.id]: true }))
                          }
                          onPause={() =>
                            setPlayingStates((prev) => ({ ...prev, [project.id]: false }))
                          }
                          onTimeUpdate={(e) => {
                            const v = e.currentTarget;
                            if (v.duration > 0) {
                              const pct = Math.min(100, (v.currentTime / v.duration) * 100);
                              setProgressById((prev) => ({ ...prev, [project.id]: pct }));
                            }
                          }}
                          onEnded={() => {
                            setPlayingStates((prev) => ({ ...prev, [project.id]: false }));
                            if (autoAdvance && projects.length > 1 && idx === activeIndex) {
                              scrollToSlide(idx + 1);
                            }
                          }}
                          onError={() =>
                            setVideoErrors((prev) => ({ ...prev, [project.id]: true }))
                          }
                          style={
                            isQuarterTurn
                              ? {
                                  width: '100cqh',
                                  height: '100cqw',
                                  transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
                                }
                              : rotation !== 0
                                ? { transform: `rotate(${rotation}deg)` }
                                : undefined
                          }
                          className={
                            isQuarterTurn
                              ? `absolute top-1/2 left-1/2 cursor-pointer object-cover transition-opacity duration-200 ${
                                  frameLoaded ? 'opacity-100' : 'opacity-0'
                                }`
                              : 'h-full w-full cursor-pointer object-cover'
                          }
                        >
                          {sources.map((source, sourceIdx) => (
                            <source
                              key={`${source.src}-${source.type}`}
                              src={source.src}
                              type={source.type}
                              onError={
                                sourceIdx === sources.length - 1
                                  ? () =>
                                      setVideoErrors((prev) => ({
                                        ...prev,
                                        [project.id]: true,
                                      }))
                                  : undefined
                              }
                            />
                          ))}
                        </video>
                      </>
                    );
                  })()
                ) : (
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                )}

                {/* Subtle top status badges */}
                <div className="pointer-events-none absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {isActive && isPlaying && (
                      <span className="inline-flex items-center gap-1.5 border border-[#E5A952]/40 bg-[#09090C]/85 px-2 py-0.5 text-[10px] tracking-[0.16em] text-[#F4F1EA] uppercase">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E06C53]" />
                        <span>Playing</span>
                      </span>
                    )}
                  </div>

                  {project.duration && (
                    <span className="border border-[#F4F1EA]/15 bg-[#09090C]/80 px-2 py-0.5 text-[10px] tracking-[0.14em] text-[#F4F1EA] tabular-nums">
                      {project.duration}
                    </span>
                  )}
                </div>

                {/* Click-to-open Full Cinema Modal Overlay Button */}
                <button
                  ref={(el) => {
                    triggerRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => onSelectProject(project, triggerRefs.current[idx])}
                  aria-label={`Play ${project.title}`}
                  className="absolute right-3 bottom-3 inline-flex items-center gap-2 border border-[#F4F1EA]/25 bg-[#09090C]/85 px-3 py-1.5 text-[11px] tracking-[0.15em] text-[#F4F1EA] uppercase backdrop-blur-xs transition-all duration-200 hover:border-[#E5A952] hover:bg-[#E5A952] hover:text-[#09090C]"
                >
                  <svg
                    width="10"
                    height="12"
                    viewBox="0 0 12 14"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M1 1.2L11 7L1 12.8V1.2Z" />
                  </svg>
                  <span>Full Cinema View</span>
                </button>

                {/* Live Playback Progress Track */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-[#F4F1EA]/15"
                >
                  <div
                    className="h-full bg-gradient-to-r from-[#E5A952] to-[#4BB4C0] transition-[width] duration-150"
                    style={{ width: `${isActive ? progress : 0}%` }}
                  />
                </div>
              </div>

              {/* Compact Slide Metadata Footer */}
              <div className="flex flex-1 flex-col justify-between gap-2 p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-xl leading-snug text-[#F4F1EA] sm:text-2xl">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project, triggerRefs.current[idx])}
                      className="text-left transition-colors hover:text-[#E5A952]"
                    >
                      {project.title}
                    </button>
                  </h3>

                  {project.tools && project.tools.length > 0 && (
                    <span className="shrink-0 text-[10px] tracking-[0.14em] text-[#4BB4C0] uppercase">
                      {project.tools[0]}
                    </span>
                  )}
                </div>

                {project.description && (
                  <p className="line-clamp-2 text-xs leading-relaxed text-[#98979A] sm:text-sm">
                    {project.description}
                  </p>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Horizontal Slide Indicator Pills */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {projects.map((project, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`Jump to ${project.title}`}
              aria-current={isActive ? 'true' : undefined}
              className={`h-1.5 transition-all duration-300 ${
                isActive
                  ? 'w-8 bg-gradient-to-r from-[#E5A952] to-[#4BB4C0]'
                  : 'w-2.5 bg-[#F4F1EA]/20 hover:bg-[#F4F1EA]/45'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
