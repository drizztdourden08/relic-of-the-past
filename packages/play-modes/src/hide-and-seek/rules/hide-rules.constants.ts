/* @layer package @kind constants */
import type {
  Clue, Enemies, FinderPoints, FoundRange, HiderMoves, HiderPoints, NextHider, PictureAround, PictureKind, PlaceKind,
} from './hide-rules.type';
import type { Limit } from './refusal.type';

const NEXT_HIDERS: readonly NextHider[] = ['same', 'random-order', 'last-finder'];
const PICTURE_KINDS: readonly PictureKind[] = ['live', 'still', 'words'];
const PICTURE_AROUND: readonly PictureAround[] = ['spot', 'link'];
const CLUES: readonly Clue[] = ['world', 'region', 'indoors', 'music', 'warmth'];
const PLACE_KINDS: readonly PlaceKind[] = ['light', 'dark', 'houses', 'dungeons', 'special'];
const FOUND_RANGES: readonly FoundRange[] = ['screen', 'near', 'touch'];
const HIDER_MOVES: readonly HiderMoves[] = ['still', 'screen', 'free'];
const ENEMIES: readonly Enemies[] = ['none', 'harmless', 'normal'];
const FINDER_POINTS: readonly FinderPoints[] = ['place', 'time', 'first'];
const HIDER_POINTS: readonly HiderPoints[] = ['minutes', 'never-found'];

const HIDE_LIMITS = {
  players: { min: 2, max: 8 },
  rounds: { min: 1, max: 50 },
  goalPoints: { min: 1, max: 999 },
  hideSeconds: { min: 10, max: 1800 },
  roundSeconds: { min: 60, max: 7200 },
  everySeconds: { min: 5, max: 600 },
  steps: { min: 1, max: 16 },
  pieceSize: { min: 8, max: 224 },
  tiles: { min: 1, max: 16 },
  regions: { min: 1, max: 64 },
  items: { min: 0, max: 128 },
  textLength: { min: 1, max: 64 },
} as const satisfies Record<string, Limit>;

export {
  CLUES, ENEMIES, FINDER_POINTS, FOUND_RANGES, HIDER_MOVES, HIDER_POINTS, HIDE_LIMITS, NEXT_HIDERS, PICTURE_AROUND, PICTURE_KINDS,
  PLACE_KINDS,
};
