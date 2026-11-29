export interface VideoSourceEntry {
  src: string;
  type: string;
}

/**
 * Returns ordered HTML5 <source> entries for the given video path.
 * For `.mov` files containing H.264/AAC streams, providing `video/mp4` first
 * allows Chromium and Firefox to demux the stream cleanly while `video/quicktime`
 * covers Safari and iOS playback.
 */
export function getVideoSources(videoPath: string): VideoSourceEntry[] {
  const normalized = videoPath.split('?')[0].toLowerCase();

  if (normalized.endsWith('.mov')) {
    return [
      { src: videoPath, type: 'video/mp4' },
      { src: videoPath, type: 'video/quicktime' },
    ];
  }

  if (normalized.endsWith('.webm')) {
    return [{ src: videoPath, type: 'video/webm' }];
  }

  if (normalized.endsWith('.m4v')) {
    return [
      { src: videoPath, type: 'video/x-m4v' },
      { src: videoPath, type: 'video/mp4' },
    ];
  }

  return [{ src: videoPath, type: 'video/mp4' }];
}
