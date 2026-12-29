/* @layer bridge-wasm @kind types */
import type { WorldSignName } from '../../world-map-signs';

interface OutdoorPlace {
  side: 'light' | 'dark';
  x: number;
  y: number;
}

interface StoryMark {
  x: number;
  y: number;
  sign: WorldSignName;
  number: number | null;
  isNext: boolean;
}

interface WorldMapFacts {
  hero: OutdoorPlace | null;
  mirror: OutdoorPlace | null;
  birdComes: boolean;
  birdPlaces: readonly { x: number; y: number }[];
  birdSides: readonly OutdoorPlace['side'][];
  swordGoal: OutdoorPlace | null;
  marksSide: OutdoorPlace['side'];
  marks: readonly StoryMark[];
}

export type { OutdoorPlace, StoryMark, WorldMapFacts };
