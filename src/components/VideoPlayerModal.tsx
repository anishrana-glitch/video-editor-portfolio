import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { AspectRatio, Project } from '../types/portfolio';
import { getVideoSources } from '../utils/videoFormat';

interface VideoPlayerModalProps {
  project: Project;
  projects: Project[];
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  returnFocusTo?: HTMLElement | null;
}

function parseAspectRatio(ratio: AspectRatio): number {
  switch (ratio) {
    case '9:16':
      return 9 / 16;
    case '4:5':
      return 4 / 5;
    case '1:1':
      return 1;
    case '2.39:1':
      return 2.39;
    case '16:9':
    default:
      return 16 / 9;
  }
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const totalSeconds = Math.floor(seconds);
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function VideoPlayerModal({
  project,
  projects,
  onClose,
  onSelectProject,
  returnFocusTo,
}: VideoPlayerModalProps) {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const hideControlsTimerRef = useRef<number | null>(null);

  const prefersReducedMotion = useReducedMotion();

  const [mediaRatio, setMediaRatio] = useState<number>(() =>
    parseAspectRatio(project.aspectRatio),
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [frameLoaded, setFrameLoaded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [bufferedPercent, setBufferedPercent] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);

  const currentIndex = projects.findIndex((item) => item.id === project.id);
  const hasMultiple = projects.length > 1;
  const prevProject =
    hasMultiple && currentIndex >= 0
      ? projects[(currentIndex - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    hasMultiple && currentIndex >= 0
      ? projects[(currentIndex + 1) % projects.length]
      : null;

  const clearHideTimer = useCallback(() => {
    if (hideControlsTimerRef.current !== null) {
      window.clearTimeout(hideControlsTimerRef.current);
      hideControlsTimerRef.current = null;
    }
  }, []);

  const scheduleHideControls = useCallback(() => {
    clearHideTimer();
    setControlsVisible(true);
    if (!isPlaying) return;
    hideControlsTimerRef.current = window.setTimeout(() => {
      setControlsVisible(false);
    }, 2400);
  }, [clearHideTimer, isPlaying]);

  // Lock background scroll & restore focus on unmount
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      returnFocusTo?.focus?.();
    };
  }, [returnFocusTo]);

  // Reset & pause previous video cleanly when project changes or modal unmounts
  useEffect(() => {
    const video = videoRef.current;
    setMediaRatio(parseAspectRatio(project.aspectRatio));
    setIsPlaying(false);
    setIsBuffering(true);
    setHasError(false);
    setFrameLoaded(false);
    setCurrentTime(0);
    setDuration(0);
    setBufferedPercent(0);
    setControlsVisible(true);

    if (!video) return;

    video.pause();
    video.currentTime = 0;
    video.volume = volume;
    video.muted = isMuted;

    // Attempt user-initiated playback immediately when modal opens/switches
    const playAttempt = video.play();
    if (playAttempt && typeof playAttempt.then === 'function') {
      playAttempt
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // Respect strict browser autoplay restrictions gracefully without breaking UI
          setIsPlaying(false);
          setIsBuffering(false);
        });
    }

    return () => {
      clearHideTimer();
      video.pause();
    };
    // Intentionally keyed on project.id so switching projects cleanly resets and pauses previous video
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project.id]);

  // Keep native video volume/mute synced
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = volume;
    video.muted = isMuted;
  }, [volume, isMuted]);

  // Listen to fullscreen state changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      const doc = document as Document & { webkitFullscreenElement?: Element | null };
      setIsFullscreen(Boolean(document.fullscreenElement || doc.webkitFullscreenElement));
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    };
  }, []);

  const handleClose = useCallback(() => {
    const video = videoRef.current;
    if (video) {
      video.pause();
    }
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    onClose();
  }, [onClose]);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video || hasError) return;

    if (video.paused || video.ended) {
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => setIsPlaying(false));
      }
    } else {
      video.pause();
    }
    scheduleHideControls();
  }, [hasError, scheduleHideControls]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (!next && volume === 0) {
        setVolume(0.7);
      }
      return next;
    });
    scheduleHideControls();
  }, [scheduleHideControls, volume]);

  const toggleFullscreen = useCallback(async () => {
    const stage = stageRef.current as (HTMLDivElement & {
      webkitRequestFullscreen?: () => Promise<void>;
    }) | null;
    const video = videoRef.current as (HTMLVideoElement & {
      webkitEnterFullscreen?: () => void;
    }) | null;

    if (!stage) return;

    try {
      const doc = document as Document & {
        webkitFullscreenElement?: Element | null;
        webkitExitFullscreen?: () => Promise<void>;
      };

      if (document.fullscreenElement || doc.webkitFullscreenElement) {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (doc.webkitExitFullscreen) {
          await doc.webkitExitFullscreen();
        }
      } else if (stage.requestFullscreen) {
        await stage.requestFullscreen();
      } else if (stage.webkitRequestFullscreen) {
        await stage.webkitRequestFullscreen();
      } else if (video?.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      }
    } catch {
      // Fallback for iOS Safari where container fullscreen isn't supported
      if (video?.webkitEnterFullscreen) {
        try {
          video.webkitEnterFullscreen();
        } catch {
          // Ignore unsupported fullscreen environments
        }
      }
    }
  }, []);

  const seekBy = useCallback(
    (deltaSeconds: number) => {
      const video = videoRef.current;
      if (!video || !Number.isFinite(video.duration)) return;
      const nextTime = Math.min(Math.max(0, video.currentTime + deltaSeconds), video.duration);
      video.currentTime = nextTime;
      setCurrentTime(nextTime);
      scheduleHideControls();
    },
    [scheduleHideControls],
  );

  // Keyboard shortcuts + accessible Focus Trap
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (document.fullscreenElement) return;
        event.preventDefault();
        handleClose();
        return;
      }

      // Focus trap inside modal
      if (event.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length > 0) {
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
        return;
      }

      const target = event.target as HTMLElement | null;
      const isRangeInput =
        target instanceof HTMLInputElement && target.type === 'range';

      switch (event.key.toLowerCase()) {
        case ' ':
          if (!(target instanceof HTMLButtonElement)) {
            event.preventDefault();
            togglePlay();
          }
          break;
        case 'k':
          event.preventDefault();
          togglePlay();
          break;
        case 'm':
          event.preventDefault();
          toggleMute();
          break;
        case 'f':
          event.preventDefault();
          void toggleFullscreen();
          break;
        case 'arrowleft':
          if (!isRangeInput) {
            event.preventDefault();
            seekBy(-5);
          }
          break;
        case 'arrowright':
          if (!isRangeInput) {
            event.preventDefault();
            seekBy(5);
          }
          break;
        case 'arrowup':
          if (!isRangeInput) {
            event.preventDefault();
            setIsMuted(false);
            setVolume((v) => Math.min(1, Number((v + 0.1).toFixed(2))));
            scheduleHideControls();
          }
          break;
        case 'arrowdown':
          if (!isRangeInput) {
            event.preventDefault();
            setVolume((v) => {
              const next = Math.max(0, Number((v - 0.1).toFixed(2)));
              if (next === 0) setIsMuted(true);
              return next;
            });
            scheduleHideControls();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleClose, scheduleHideControls, seekBy, toggleFullscreen, toggleMute, togglePlay]);

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const handleRetry = () => {
    const video = videoRef.current;
    if (!video) return;
    setHasError(false);
    setIsBuffering(true);
    video.load();
    const p = video.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => setIsPlaying(false));
    }
  };

  return (
    <motion.div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0B0C]/95 p-4 backdrop-blur-md md:p-8"
    >
      {/* Modal Header Bar */}
      <div className="mb-3 flex w-full max-w-[1120px] items-center justify-between gap-4 border-b border-[#F2EFE9]/10 pb-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5 text-[10px] tracking-[0.2em] text-[#8E8C86] uppercase md:text-[11px]">
            <span>{project.category}</span>
            {project.year && (
              <>
                <span aria-hidden="true">/</span>
                <span className="tabular-nums">{project.year}</span>
              </>
            )}
            <span aria-hidden="true">/</span>
            <span className="tabular-nums">{project.aspectRatio}</span>
          </div>
          <h2
            id="video-modal-title"
            className="mt-0.5 truncate font-serif text-xl text-[#F2EFE9] md:text-2xl"
          >
            {project.title}
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-3 md:gap-5">
          {hasMultiple && prevProject && nextProject && (
            <div className="hidden items-center gap-3 border-r border-[#F2EFE9]/10 pr-4 sm:flex">
              <button
                type="button"
                onClick={() => {
                  videoRef.current?.pause();
                  onSelectProject(prevProject);
                }}
                aria-label={`Previous project: ${prevProject.title}`}
                className="text-[11px] tracking-[0.16em] text-[#8E8C86] uppercase transition-colors hover:text-[#F2EFE9]"
              >
                &larr; Prev
              </button>
              <button
                type="button"
                onClick={() => {
                  videoRef.current?.pause();
                  onSelectProject(nextProject);
                }}
                aria-label={`Next project: ${nextProject.title}`}
                className="text-[11px] tracking-[0.16em] text-[#8E8C86] uppercase transition-colors hover:text-[#F2EFE9]"
              >
                Next &rarr;
              </button>
            </div>
          )}

          <button
            ref={closeButtonRef}
            type="button"
            onClick={handleClose}
            aria-label="Close video player"
            className="inline-flex h-9 items-center gap-2 border border-[#F2EFE9]/15 bg-[#131315] px-3 text-[11px] tracking-[0.18em] text-[#F2EFE9] uppercase transition-colors hover:border-[#F2EFE9]/40 hover:bg-[#1A1A1D]"
          >
            <span>Close</span>
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M1 1L11 11M11 1L1 11"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="square"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Cinema Screening Frame (Preserves exact aspect ratio for landscape & vertical) */}
      <motion.div
        ref={stageRef}
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.985 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        onMouseMove={scheduleHideControls}
        onMouseLeave={() => {
          if (isPlaying) setControlsVisible(false);
        }}
        style={
          isFullscreen
            ? undefined
            : {
                aspectRatio: String(mediaRatio),
                width: `min(92vw, 1120px, calc(66vh * ${mediaRatio}))`,
              }
        }
        className={`relative flex items-center justify-center overflow-hidden border border-[#F2EFE9]/12 bg-[#050506] ${
          isFullscreen ? 'h-full w-full border-0' : 'max-h-[68vh]'
        }`}
      >
        {(() => {
          const sources = getVideoSources(project.video);
          const rotation = project.displayRotation ?? 0;
          const isQuarterTurn = Math.abs(rotation) === 90;

          return (
            <div
              style={
                isQuarterTurn
                  ? {
                      aspectRatio: String(mediaRatio),
                      width: isFullscreen
                        ? `min(100vw, calc(100vh * ${mediaRatio}))`
                        : '100%',
                      height: isFullscreen ? 'auto' : '100%',
                      containerType: 'size',
                    }
                  : undefined
              }
              className={
                isQuarterTurn
                  ? 'relative flex max-h-full max-w-full items-center justify-center overflow-hidden'
                  : 'relative flex h-full w-full items-center justify-center'
              }
            >
              {isQuarterTurn && !frameLoaded && !hasError && project.thumbnail && (
                <img
                  src={project.thumbnail}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-contain"
                />
              )}
              <video
                key={project.id}
                ref={videoRef}
                poster={isQuarterTurn ? undefined : project.thumbnail}
                playsInline
                preload="metadata"
                onClick={togglePlay}
                onLoadedData={() => setFrameLoaded(true)}
                onLoadedMetadata={(e) => {
                  const v = e.currentTarget;
                  if (v.videoWidth > 0 && v.videoHeight > 0) {
                    const rawRatio = v.videoWidth / v.videoHeight;
                    setMediaRatio(isQuarterTurn ? 1 / rawRatio : rawRatio);
                  }
                  if (Number.isFinite(v.duration)) {
                    setDuration(v.duration);
                  }
                  setIsBuffering(false);
                }}
                onCanPlay={() => setIsBuffering(false)}
                onWaiting={() => setIsBuffering(true)}
                onPlaying={() => {
                  setIsPlaying(true);
                  setIsBuffering(false);
                  scheduleHideControls();
                }}
                onPause={() => {
                  setIsPlaying(false);
                  setControlsVisible(true);
                }}
                onEnded={() => {
                  setIsPlaying(false);
                  setControlsVisible(true);
                }}
                onTimeUpdate={(e) => {
                  const v = e.currentTarget;
                  setCurrentTime(v.currentTime);
                  if (v.buffered.length > 0 && v.duration > 0) {
                    const bufferedEnd = v.buffered.end(v.buffered.length - 1);
                    setBufferedPercent(Math.min(100, (bufferedEnd / v.duration) * 100));
                  }
                }}
                onError={() => {
                  setHasError(true);
                  setIsBuffering(false);
                  setIsPlaying(false);
                }}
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
                    ? `absolute top-1/2 left-1/2 cursor-pointer object-contain transition-opacity duration-200 ${
                        frameLoaded ? 'opacity-100' : 'opacity-0'
                      }`
                    : 'h-full w-full cursor-pointer object-contain'
                }
              >
                {sources.map((source, sourceIdx) => (
                  <source
                    key={`${source.src}-${source.type}`}
                    src={source.src}
                    type={source.type}
                    onError={
                      sourceIdx === sources.length - 1
                        ? () => {
                            setHasError(true);
                            setIsBuffering(false);
                            setIsPlaying(false);
                          }
                        : undefined
                    }
                  />
                ))}
              </video>
            </div>
          );
        })()}

        {/* Loading / Buffering Overlay */}
        {isBuffering && !hasError && (
          <div
            aria-live="polite"
            className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#0B0B0C]/45"
          >
            <div className="flex items-center gap-3 border border-[#F2EFE9]/15 bg-[#0B0B0C]/85 px-4 py-2 text-[11px] tracking-[0.2em] text-[#C7BFB3] uppercase">
              <span className="h-2.5 w-2.5 animate-spin rounded-full border border-[#C7BFB3] border-t-transparent" />
              <span>Loading cut</span>
            </div>
          </div>
        )}

        {/* Center Play Overlay when Paused */}
        {!isPlaying && !isBuffering && !hasError && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label="Play video"
            className="absolute flex h-14 w-14 items-center justify-center rounded-full border border-[#F2EFE9]/40 bg-[#0B0B0C]/75 text-[#F2EFE9] transition-transform duration-200 hover:scale-105 hover:border-[#F2EFE9]"
          >
            <svg
              width="14"
              height="16"
              viewBox="0 0 12 14"
              fill="currentColor"
              aria-hidden="true"
              className="translate-x-[1px]"
            >
              <path d="M1 1.2L11 7L1 12.8V1.2Z" />
            </svg>
          </button>
        )}

        {/* Error State */}
        {hasError && (
          <div
            role="alert"
            className="absolute inset-0 flex flex-col items-center justify-center bg-[#0F0F11] p-6 text-center"
          >
            <p className="text-[11px] tracking-[0.2em] text-[#8E8C86] uppercase">
              Playback Unavailable
            </p>
            <p className="mt-2 font-serif text-2xl text-[#F2EFE9]">
              Video source could not be loaded.
            </p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#8E8C86]">
              Verify that <code className="text-[#C7BFB3]">{project.video}</code> exists in a
              browser-supported MP4 or MOV format or try reloading the stream.
            </p>
            <div className="mt-5 flex items-center gap-4">
              <button
                type="button"
                onClick={handleRetry}
                className="border border-[#F2EFE9]/25 px-4 py-1.5 text-[11px] tracking-[0.16em] text-[#F2EFE9] uppercase transition-colors hover:border-[#F2EFE9]/60"
              >
                Retry
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="text-[11px] tracking-[0.16em] text-[#8E8C86] uppercase transition-colors hover:text-[#F2EFE9]"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* Custom Minimal Controls Overlay */}
        {!hasError && (
          <div
            className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0B0C]/95 via-[#0B0B0C]/70 to-transparent px-3 pt-10 pb-3 transition-opacity duration-300 sm:px-5 sm:pb-4 ${
              controlsVisible || !isPlaying
                ? 'opacity-100'
                : 'pointer-events-none opacity-0'
            }`}
          >
            {/* Timeline Scrubber */}
            <div className="relative mb-3 flex h-4 items-center">
              <div className="pointer-events-none relative h-[2px] w-full bg-[#F2EFE9]/15">
                <div
                  className="absolute inset-y-0 left-0 bg-[#F2EFE9]/25 transition-all"
                  style={{ width: `${bufferedPercent}%` }}
                />
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#E5A952] to-[#4BB4C0]"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={duration || 0}
                step="any"
                value={currentTime}
                aria-label="Seek video timeline"
                onChange={(e) => {
                  const nextTime = Number(e.target.value);
                  if (videoRef.current) {
                    videoRef.current.currentTime = nextTime;
                  }
                  setCurrentTime(nextTime);
                  scheduleHideControls();
                }}
                className="cinema-range absolute inset-0 h-4 w-full"
              />
            </div>

            {/* Bottom Control Buttons */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 sm:gap-4">
                {/* Play / Pause */}
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="flex h-8 w-8 items-center justify-center text-[#F2EFE9] transition-opacity hover:opacity-75"
                >
                  {isPlaying ? (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                      <rect x="1.5" y="1" width="3" height="10" />
                      <rect x="7.5" y="1" width="3" height="10" />
                    </svg>
                  ) : (
                    <svg
                      width="12"
                      height="14"
                      viewBox="0 0 12 14"
                      fill="currentColor"
                      aria-hidden="true"
                      className="translate-x-[1px]"
                    >
                      <path d="M1 1.2L11 7L1 12.8V1.2Z" />
                    </svg>
                  )}
                </button>

                {/* Time Readout */}
                <div className="text-[11px] tracking-[0.1em] text-[#C7BFB3] tabular-nums">
                  <span className="text-[#F2EFE9]">{formatTime(currentTime)}</span>
                  <span className="mx-1 text-[#8E8C86]">/</span>
                  <span className="text-[#8E8C86]">{formatTime(duration)}</span>
                </div>
              </div>

              {/* Volume & Fullscreen */}
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted || volume === 0 ? 'Unmute audio' : 'Mute audio'}
                    className="flex h-8 w-8 items-center justify-center text-[#C7BFB3] transition-colors hover:text-[#F2EFE9]"
                  >
                    {isMuted || volume === 0 ? (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        aria-hidden="true"
                      >
                        <path d="M11 5L6 9H2v6h4l5 4V5z" />
                        <line x1="22" y1="9" x2="16" y2="15" />
                        <line x1="16" y1="9" x2="22" y2="15" />
                      </svg>
                    ) : (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        aria-hidden="true"
                      >
                        <path d="M11 5L6 9H2v6h4l5 4V5z" />
                        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                        {volume > 0.45 && <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />}
                      </svg>
                    )}
                  </button>

                  <div className="relative hidden h-4 w-16 items-center sm:flex md:w-20">
                    <div className="pointer-events-none relative h-[2px] w-full bg-[#F2EFE9]/20">
                      <div
                        className="absolute inset-y-0 left-0 bg-[#C7BFB3]"
                        style={{ width: `${(isMuted ? 0 : volume) * 100}%` }}
                      />
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.02}
                      value={isMuted ? 0 : volume}
                      aria-label="Volume"
                      onChange={(e) => {
                        const nextVol = Number(e.target.value);
                        setVolume(nextVol);
                        setIsMuted(nextVol === 0);
                        scheduleHideControls();
                      }}
                      className="cinema-range absolute inset-0 h-4 w-full"
                    />
                  </div>
                </div>

                {/* Fullscreen Toggle */}
                <button
                  type="button"
                  onClick={() => void toggleFullscreen()}
                  aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                  className="flex h-8 w-8 items-center justify-center text-[#C7BFB3] transition-colors hover:text-[#F2EFE9]"
                >
                  {isFullscreen ? (
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      aria-hidden="true"
                    >
                      <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
                    </svg>
                  ) : (
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      aria-hidden="true"
                    >
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </motion.div>

      {/* Subtle Footer Caption & Keyboard Hints */}
      <div className="mt-3 flex w-full max-w-[1120px] flex-wrap items-center justify-between gap-2 text-[11px] text-[#8E8C86]">
        <p className="max-w-xl truncate">
          {project.description || `${project.title} — ${project.category}`}
        </p>
        <p className="hidden tracking-[0.14em] uppercase md:block">
          Space: Play/Pause · &larr;/&rarr;: Seek 5s · M: Mute · F: Fullscreen · Esc: Close
        </p>
      </div>
    </motion.div>
  );
}
