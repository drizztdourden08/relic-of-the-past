/* @layer bridge-wasm @kind types */
import type { RainGround } from '../rain-ground/rain-ground.type';
import type { Standing } from '../woods/woods.type';

type Cover = 'bare' | 'grown';

interface Puddle {
  x: number;
  y: number;
  wide: number;
  flatness: number;
}

interface PlacedPuddle {
  room: number;
  size: number;
  order: number;
}

interface Land {
  standing: Standing;
  ground: RainGround;
}

interface PuddleDraft {
  bare: PlacedPuddle[];
  grown: PlacedPuddle[];
  wanted: number;
  room: number;
}

interface PuddleInputs {
  vectors: { u_puddleRooms: readonly number[] };
  lists: { u_puddles: Float32Array };
}

interface PuddlesShown extends PuddleInputs {
  grown: number;
}

interface PuddleWork {
  area: number;
  standing: (() => Standing | null) | null;
  puddles: (() => PuddleInputs | null) | null;
  ground: RainGround;
}

interface JoinedPuddles {
  follow: (area: number, time: number) => PuddlesShown;
  rest: () => void;
}

interface PuddlesNow {
  standing: Standing | null;
  area: number;
  time: number;
  changedAt: number;
  shownArea: number;
  shownAt: number;
  coming: PuddleInputs | null;
  next: (() => PuddleInputs | null) | null;
  found: PuddleInputs;
}

export type { Cover, JoinedPuddles, Land, Puddle, PuddleDraft, PuddleInputs, PuddlesNow, PuddlesShown, PuddleWork };
