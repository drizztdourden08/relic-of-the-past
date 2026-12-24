/* @layer renderer-components @kind logic */
import type { MsuPackManifest } from '@rotp/game-data';
import type { SlotRow } from '../TrackList.type';
import { filesOf } from './files-of';

const trackRows = (manifest: MsuPackManifest, nameOf: (trackNum: number) => string): SlotRow[] => [...manifest.tracks]
  .sort((a, b) => a.trackNum - b.trackNum)
  .map((track) => ({
    key: `track-${track.trackNum}`,
    number: `#${track.trackNum}`,
    title: nameOf(track.trackNum),
    layerCount: track.layers.length,
    files: filesOf(track.layers),
  }));

export { trackRows };
