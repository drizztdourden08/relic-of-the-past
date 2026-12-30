/* @layer bridge-wasm @kind logic */
import {
  BIRD_AT, BIRD_PLACES, BIRD_WORLDS_AT, DARK_BIT, LIGHT_BIT, MARK_BYTES, MARKS_AT, MIRROR_AT, SIGN_OF_CODE, SWORD_AT,
} from './world-map-facts.constants';
import type { OutdoorPlace, StoryMark, WorldMapFacts } from './world-map-facts.type';

const wordAt = (bytes: Uint8Array, at: number): number => (bytes[at] ?? 0) | ((bytes[at + 1] ?? 0) << 8);

const sideOf = (flag: number | undefined): OutdoorPlace['side'] => (flag ? 'dark' : 'light');

const placeAt = (bytes: Uint8Array, at: number): OutdoorPlace | null =>
  (bytes[at] ? { side: sideOf(bytes[at + 1]), x: wordAt(bytes, at + 2), y: wordAt(bytes, at + 4) } : null);

const markAt = (bytes: Uint8Array, at: number): StoryMark => {
  const number = bytes[at + 5] ?? 0;
  return {
    x: wordAt(bytes, at),
    y: wordAt(bytes, at + 2),
    sign: SIGN_OF_CODE[bytes[at + 4] ?? 0] ?? 'spot',
    number: number > 0 ? number : null,
    isNext: bytes[at + 6] === 1,
  };
};

const sidesOf = (bits: number): OutdoorPlace['side'][] => [
  ...(bits & LIGHT_BIT ? ['light' as const] : []), ...(bits & DARK_BIT ? ['dark' as const] : []),
];

const decodeWorldMapFacts = (bytes: Uint8Array): WorldMapFacts => ({
  hero: placeAt(bytes, 0),
  mirror: placeAt(bytes, MIRROR_AT),
  birdComes: bytes[BIRD_AT] === 1,
  birdPlaces: Array.from({ length: BIRD_PLACES }, (_, place) => {
    const at = BIRD_AT + 1 + place * 4;
    return { x: wordAt(bytes, at), y: wordAt(bytes, at + 2) };
  }),
  birdSides: sidesOf(bytes[BIRD_WORLDS_AT] ?? 0),
  swordGoal: placeAt(bytes, SWORD_AT),
  marksSide: sideOf(bytes[MARKS_AT]),
  marks: Array.from({ length: bytes[MARKS_AT + 1] ?? 0 }, (_, mark) => markAt(bytes, MARKS_AT + 2 + mark * MARK_BYTES)),
});

export { decodeWorldMapFacts };
