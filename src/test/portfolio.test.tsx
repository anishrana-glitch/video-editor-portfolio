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
    video: '/showcase-video/D1D9FA12-33F3-40D4-B30A-9155C79FEB08.mp4',
    description: 'Pacing and sound study.',
    aspectRatio: '16:9',
    displayRotation: -90,
    duration: '00:45',
    featured: true,
    year: '2026',
  },
  {
    id: 'test-short-02',
    title: 'Vertical Rhythm Study',
    category: 'Short-Form',
    thumbnail: '/projects/thumbnails/showcase-05.jpg',
    video: '/showcase-video/IMG_2641.mov',
    description: '9:16 mobile narrative cut.',
    aspectRatio: '9:16',
    duration: '00:14',
    featured: false,
  },
  {
    id: 'test-youtube-03',
    title: 'Essay Cut 03',
    category: 'YouTube',
    thumbnail: '/projects/thumbnails/showcase-02.jpg',
    video: '/showcase-video/IMG_0717.mov',
    aspectRatio: '16:9',
    duration: '01:16',
  },
];

describe('Portfolio Application', () => {
  it('renders Nikhil Ranjan profile, startup The Amraunik, DaVinci Resolve and CapCut wording, rotated & upright showcase videos, and no category filter bar or LinkedIn', () => {
    render(<App />);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByText('NIKHIL RANJAN')).toBeInTheDocument();
    expect(screen.getByText('VIDEO EDITOR / VIDEO EDITING LEAD')).toBeInTheDocument();
    expect(
      screen.getByText('8 YEARS OF CREATING, EDITING & REFINING STORIES.'),
    ).toBeInTheDocument();

    expect(screen.getAllByText('The Amraunik').length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText('DaVinci Resolve and CapCut')).toHaveLength(2);
    expect(screen.queryByText(/DAVINCI RESOLVE · CAPCUT/i)).not.toBeInTheDocument();
    expect(screen.getByText('clickwithnick001@gmail.com')).toBeInTheDocument();
    expect(screen.getByText('+91 6299084381')).toBeInTheDocument();
    expect(screen.getByText('@clickwith_nik')).toBeInTheDocument();
    expect(screen.getByText('Google Drive Reel')).toBeInTheDocument();

    expect(screen.queryByText(/linkedin/i)).not.toBeInTheDocument();
    expect(
      screen.queryByRole('group', { name: 'Filter projects by category' }),
    ).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /All Work/i })).not.toBeInTheDocument();

    expect(screen.getByText('HP World — Retail Launch Reel')).toBeInTheDocument();
    expect(screen.getByText('Slim Fly Gym — Brand Promo')).toBeInTheDocument();
    expect(screen.getByText('Ink Lore Tattoos — Studio Spotlight')).toBeInTheDocument();

    const showcaseRegion = screen.getByRole('region', { name: 'Horizontal video showcase' });
    const videos = showcaseRegion.querySelectorAll('video');
    expect(videos).toHaveLength(5);
    expect(videos[0].style.transform).toContain('rotate(-90deg)');
    expect(videos[1].style.transform).toBe('');
    expect(videos[4].style.transform).toContain('rotate(-90deg)');

    const sources = Array.from(showcaseRegion.querySelectorAll('video source')).map((el) =>
      el.getAttribute('src'),
    );
    expect(sources).toContain('/showcase-video/D1D9FA12-33F3-40D4-B30A-9155C79FEB08.mp4');
    expect(sources).toContain('/showcase-video/IMG_0717.mov');
    expect(sources).toContain('/showcase-video/IMG_0719.mov');
    expect(sources).toContain('/showcase-video/IMG_2523.mov');
    expect(sources).toContain('/showcase-video/IMG_2641.mov');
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

  it('opens modal, plays HTML5 MP4/MOV video, applies rotation and aspect ratios, controls playback/volume/seek/fullscreen, and cleans up on close', async () => {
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
    expect(videoEl.style.transform).toContain('rotate(-90deg)');
    const initialSources = videoEl.querySelectorAll('source');
    expect(initialSources).toHaveLength(1);
    expect(initialSources[0].getAttribute('src')).toBe(
      '/showcase-video/D1D9FA12-33F3-40D4-B30A-9155C79FEB08.mp4',
    );
    expect(initialSources[0].getAttribute('type')).toBe('video/mp4');

    // Raw 1080x1920 rotated -90deg -> visual ratio flips to 16:9
    Object.defineProperty(videoEl, 'duration', { value: 45, configurable: true });
    Object.defineProperty(videoEl, 'videoWidth', { value: 1080, configurable: true });
    Object.defineProperty(videoEl, 'videoHeight', { value: 1920, configurable: true });
    fireEvent.loadedMetadata(videoEl);
    expect(videoEl.parentElement?.parentElement?.style.aspectRatio).toBe(String(1920 / 1080));

    const scrubber = within(dialog).getByRole('slider', { name: /Seek video timeline/i });
    fireEvent.change(scrubber, { target: { value: '15' } });
    expect(videoEl.currentTime).toBe(15);

    const muteButton = within(dialog).getByRole('button', { name: /Mute audio/i });
    fireEvent.click(muteButton);
    expect(videoEl.muted).toBe(true);
    expect(within(dialog).getByRole('button', { name: /Unmute audio/i })).toBeInTheDocument();

    const volumeSlider = within(dialog).getByRole('slider', { name: /Volume/i });
    fireEvent.change(volumeSlider, { target: { value: '0.4' } });
    expect(videoEl.muted).toBe(false);
    expect(videoEl.volume).toBeCloseTo(0.4);

    const stageContainer = videoEl.parentElement?.parentElement as HTMLElement & {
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
    const movSources = nextVideoEl.querySelectorAll('source');
    expect(movSources).toHaveLength(2);
    expect(movSources[0].getAttribute('src')).toBe('/showcase-video/IMG_2641.mov');
    expect(movSources[0].getAttribute('type')).toBe('video/mp4');
    expect(movSources[1].getAttribute('type')).toBe('video/quicktime');
    expect(nextVideoEl.parentElement?.parentElement?.style.aspectRatio).toBe(String(9 / 16));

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
