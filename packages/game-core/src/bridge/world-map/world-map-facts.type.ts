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

type BirdLandings = Readonly<Record<OutdoorPlace['side'], readonly number[]>>;

interface WorldMapFacts {
  hero: OutdoorPlace | null;
  mirror: OutdoorPlace | null;
  birdComes: boolean;
  birdPlaces: readonly { x: number; y: number }[];
  landings: BirdLandings;
  swordGoal: OutdoorPlace | null;
  marksSide: OutdoorPlace['side'];
  marks: readonly StoryMark[];
}

export type { BirdLandings, OutdoorPlace, StoryMark, WorldMapFacts };
