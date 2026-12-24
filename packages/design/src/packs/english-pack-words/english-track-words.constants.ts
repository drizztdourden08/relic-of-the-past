/* @layer renderer-components @kind constants */
import { msuTrackName } from '@rotp/game-data';
import type { TrackListWords } from '../music/compounds/TrackList';
import { plural } from './plural';

const ENGLISH_TRACK_WORDS: TrackListWords = {
  trackCount: (count) => plural(count, 'track'),
  soundCount: (count) => plural(count, 'sound'),
  fileCount: (count) => plural(count, 'file'),
  layerCount: (count) => plural(count, 'layer'),
  deluxe: 'deluxe',
  empty: 'This pack fills no slot',
  noFile: 'No file',
  music: 'Music',
  sounds: 'Sounds',
  channels: { ambient: 'Ambient', sfx1: 'Effects 1', sfx2: 'Effects 2' },
  trackName: (trackNum) => msuTrackName(trackNum) ?? `Track ${trackNum}`,
  play: (fileName) => `Play ${fileName}`,
  stop: (fileName) => `Stop ${fileName}`,
  player: { repeatsFrom: (time) => `repeats from ${time}` },
};

export { ENGLISH_TRACK_WORDS };
