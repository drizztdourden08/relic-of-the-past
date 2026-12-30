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
  side: OutdoorPlace['side'];
}

interface WorldMapFacts {
  hero: OutdoorPlace | null;
  mirror: OutdoorPlace | null;
  birdComes: boolean;
  birdPlaces: readonly { x: number; y: number }[];
  birdSides: readonly OutdoorPlace['side'][];
  swordGoal: OutdoorPlace | null;
  marks: readonly StoryMark[];
}

export type { OutdoorPlace, StoryMark, WorldMapFacts };
