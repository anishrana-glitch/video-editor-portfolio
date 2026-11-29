import { useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { projects } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import type { Project } from '../types/portfolio';
import { ProjectGallery } from './ProjectGallery';
import { Reveal } from './Reveal';
import { VideoPlayerModal } from './VideoPlayerModal';

interface SelectedWorkProps {
  items?: Project[];
}

export function SelectedWork({ items = projects }: SelectedWorkProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const handleSelectProject = (
    project: Project,
    triggerElement: HTMLButtonElement | null,
  ) => {
    lastTriggerRef.current = triggerElement;
    setSelectedProject(project);
  };

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="relative overflow-hidden border-t border-[#F4F1EA]/10 bg-[#09090C] py-12 sm:py-16 md:py-22 lg:py-26"
    >
      {/* Subtle atmospheric color wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-0 h-72 w-72 rounded-full bg-[#E5A952]/7 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 pb-6 md:flex-row md:items-end md:pb-8">
            <div>
              <p className="text-[11px] tracking-[0.22em] text-[#E5A952] uppercase">
                01 &mdash; Selected Work
              </p>
              <h2
                id="selected-work-heading"
                className="mt-2 font-serif text-3xl leading-[0.98] font-normal tracking-[-0.02em] text-[#F4F1EA] sm:text-5xl md:text-6xl"
              >
                Selected Work
              </h2>
            </div>

            <a
              href={siteConfig.driveShowcaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit text-xs tracking-[0.14em] text-[#4BB4C0] uppercase underline decoration-[#4BB4C0]/35 underline-offset-4 transition-colors hover:text-[#F4F1EA]"
            >
              Google Drive Archive &#8599;
            </a>
          </div>
        </Reveal>

        <ProjectGallery
          projects={items}
          onSelectProject={handleSelectProject}
          isModalOpen={selectedProject !== null}
        />
      </div>

      <AnimatePresence>
        {selectedProject && (
          <VideoPlayerModal
            key="video-player-modal"
            project={selectedProject}
            projects={items}
            onClose={() => setSelectedProject(null)}
            onSelectProject={(nextProject) => setSelectedProject(nextProject)}
            returnFocusTo={lastTriggerRef.current}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
