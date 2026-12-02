import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import App from '../App';
import { SelectedWork } from '../components/SelectedWork';
import type { Project } from '../types/portfolio';

const TEST_PROJECTS: Project[] = [
  {
    id: 'test-commercial-01',
    title: 'Monolith Film Cut',
    category: 'Commercial',
    thumbnail: '/projects/thumbnails/showcase-01.jpg',
    video: '/projects/videos/showcase-01.mp4',
    description: 'Pacing and sound study.',
    aspectRatio: '16:9',
    duration: '01:30',
    featured: true,
    year: '2026',
  },
  {
    id: 'test-short-02',
    title: 'Vertical Rhythm Study',
    category: 'Short-Form',
    thumbnail: '/projects/thumbnails/showcase-05.jpg',
    video: '/projects/videos/showcase-05.mp4',
    description: '9:16 mobile narrative cut.',
    aspectRatio: '9:16',
    duration: '00:45',
    featured: false,
  },
  {
    id: 'test-youtube-03',
    title: 'Essay Cut 03',
    category: 'YouTube',
    thumbnail: '/projects/thumbnails/showcase-02.jpg',
    video: '/projects/videos/showcase-02.mp4',
    aspectRatio: '16:9',
    duration: '08:12',
  },
];

describe('Portfolio Application', () => {
  it('renders Nikhil Ranjan profile, startup The Amraunik, DaVinci Resolve and CapCut wording, showcase videos, and no category filter bar or LinkedIn', () => {
    render(<App />);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByText('NIKHIL RANJAN')).toBeInTheDocument();
    expect(screen.getByText('VIDEO EDITOR / VIDEO EDITING LEAD')).toBeInTheDocument();
    expect(
      screen.getByText('8 YEARS OF CREATING, EDITING & REFINING STORIES.'),
    ).toBeInTheDocument();

    // Startup, tools wording & contact details
    expect(screen.getAllByText('The Amraunik').length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText('DaVinci Resolve and CapCut')).toHaveLength(2);
    expect(screen.queryByText(/DAVINCI RESOLVE · CAPCUT/i)).not.toBeInTheDocument();
    expect(screen.getByText('clickwithnick001@gmail.com')).toBeInTheDocument();
    expect(screen.getByText('+91 6299084381')).toBeInTheDocument();
    expect(screen.getByText('@clickwith_nik')).toBeInTheDocument();
    expect(screen.getByText('Google Drive Reel')).toBeInTheDocument();

    // LinkedIn and category filter group must be absent
    expect(screen.queryByText(/linkedin/i)).not.toBeInTheDocument();
    expect(
      screen.queryByRole('group', { name: 'Filter projects by category' }),
    ).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /All Work/i })).not.toBeInTheDocument();

    // Real showcase videos rendered
    expect(screen.getByText('HP World — Retail Launch Reel')).toBeInTheDocument();
    expect(screen.getByText('Slim Fly Gym — Brand Promo')).toBeInTheDocument();
    expect(screen.getByText('Ink Lore Tattoos — Studio Spotlight')).toBeInTheDocument();

    // Footer omits Email, Instagram, WhatsApp, and Video Archive, and shows credit link
    const footer = screen.getByRole('contentinfo');
    expect(within(footer).queryByText('Email')).not.toBeInTheDocument();
    expect(within(footer).queryByText('Instagram')).not.toBeInTheDocument();
    expect(within(footer).queryByText('WhatsApp')).not.toBeInTheDocument();
    expect(within(footer).queryByText('Video Archive')).not.toBeInTheDocument();

    const creditLink = within(footer).getByRole('link', { name: 'Anish Rana' });
    expect(creditLink).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/anish-rana-4790a8262',
    );
  });

  it('toggles the mobile navigation menu and closes with Escape', async () => {
    render(<App />);

    const menuButton = screen.getByRole('button', { name: /open navigation menu/i });
    fireEvent.click(menuButton);

    expect(screen.getByRole('dialog', { name: 'Mobile navigation' })).toBeInTheDocument();
    expect(document.body.style.overflow).toBe('hidden');

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'Mobile navigation' })).not.toBeInTheDocument();
    });
    expect(document.body.style.overflow).toBe('');
  });
});

describe('SelectedWork Horizontal Auto-Play & VideoPlayerModal', () => {
  it('slides horizontally, auto-advances sequentially on video end, and toggles audio mute', () => {
    render(<SelectedWork items={TEST_PROJECTS} />);

    expect(screen.getByText('01 / 03')).toBeInTheDocument();

    const nextBtn = screen.getByRole('button', { name: /Next showcase video/i });
    fireEvent.click(nextBtn);
    expect(screen.getByText('02 / 03')).toBeInTheDocument();

    const showcaseRegion = screen.getByRole('region', { name: 'Horizontal video showcase' });
    const slideVideos = showcaseRegion.querySelectorAll('video');
    expect(slideVideos).toHaveLength(3);

    fireEvent.ended(slideVideos[1]);
    expect(screen.getByText('03 / 03')).toBeInTheDocument();

    const soundBtn = screen.getByRole('button', { name: /Unmute carousel preview/i });
    fireEvent.click(soundBtn);
    expect(screen.getByRole('button', { name: /Mute carousel preview/i })).toBeInTheDocument();
    expect(slideVideos[2].muted).toBe(false);
  });

  it('opens modal, plays HTML5 video, preserves aspect ratios, controls playback/volume/seek/fullscreen, and cleans up on close', async () => {
    render(<SelectedWork items={TEST_PROJECTS} />);

    const playMock = vi.spyOn(HTMLMediaElement.prototype, 'play');
    const pauseMock = vi.spyOn(HTMLMediaElement.prototype, 'pause');

    await act(async () => {
      fireEvent.click(
        screen.getByRole('button', { name: /Play Monolith Film Cut/i }),
      );
    });

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText('Monolith Film Cut')).toBeInTheDocument();
    expect(document.body.style.overflow).toBe('hidden');
    expect(playMock).toHaveBeenCalled();

    const videoEl = dialog.querySelector('video') as HTMLVideoElement;
    expect(videoEl).toBeTruthy();
    expect(videoEl.getAttribute('src')).toBe('/projects/videos/showcase-01.mp4');

    Object.defineProperty(videoEl, 'duration', { value: 90, configurable: true });
    Object.defineProperty(videoEl, 'videoWidth', { value: 1920, configurable: true });
    Object.defineProperty(videoEl, 'videoHeight', { value: 1080, configurable: true });
    fireEvent.loadedMetadata(videoEl);

    const scrubber = within(dialog).getByRole('slider', { name: /Seek video timeline/i });
    fireEvent.change(scrubber, { target: { value: '30' } });
    expect(videoEl.currentTime).toBe(30);

    const muteButton = within(dialog).getByRole('button', { name: /Mute audio/i });
    fireEvent.click(muteButton);
    expect(videoEl.muted).toBe(true);
    expect(within(dialog).getByRole('button', { name: /Unmute audio/i })).toBeInTheDocument();

    const volumeSlider = within(dialog).getByRole('slider', { name: /Volume/i });
    fireEvent.change(volumeSlider, { target: { value: '0.4' } });
    expect(videoEl.muted).toBe(false);
    expect(videoEl.volume).toBeCloseTo(0.4);

    const stageContainer = videoEl.parentElement as HTMLElement & {
      requestFullscreen: () => Promise<void>;
    };
    const requestFullscreenMock = vi.fn().mockResolvedValue(undefined);
    stageContainer.requestFullscreen = requestFullscreenMock;
    await act(async () => {
      fireEvent.click(within(dialog).getByRole('button', { name: /Enter fullscreen/i }));
    });
    expect(requestFullscreenMock).toHaveBeenCalledTimes(1);

    await act(async () => {
      fireEvent.click(within(dialog).getByRole('button', { name: /Next project/i }));
    });
    expect(pauseMock).toHaveBeenCalled();
    expect(within(dialog).getByText('Vertical Rhythm Study')).toBeInTheDocument();
    const nextVideoEl = dialog.querySelector('video') as HTMLVideoElement;
    expect(nextVideoEl.getAttribute('src')).toBe('/projects/videos/showcase-05.mp4');
    expect(nextVideoEl.parentElement?.style.aspectRatio).toBe(String(9 / 16));

    fireEvent.click(within(dialog).getByRole('button', { name: /Close video player/i }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    expect(document.body.style.overflow).toBe('');
  });

  it('displays an error state if a video file fails to load', async () => {
    render(<SelectedWork items={TEST_PROJECTS} />);

    await act(async () => {
      fireEvent.click(
        screen.getByRole('button', { name: /Play Monolith Film Cut/i }),
      );
    });

    const dialog = screen.getByRole('dialog');
    const videoEl = dialog.querySelector('video') as HTMLVideoElement;
    fireEvent.error(videoEl);

    expect(within(dialog).getByRole('alert')).toBeInTheDocument();
    expect(
      within(dialog).getByText('Video source could not be loaded.'),
    ).toBeInTheDocument();
  });
});
