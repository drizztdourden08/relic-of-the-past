/* @layer bridge-wasm @kind types */
interface LeafTree {
  x: number;
  foot: number;
  half: number;
  isBig: boolean;
  isBlooming: boolean;
  first: number;
  second: number;
}

interface LeafLand {
  width: number;
  height: number;
  isDark: boolean;
  isJoined: boolean;
  solid: Uint8Array;
  over: Uint8Array;
  foot: Uint16Array;
  ground: Uint8Array;
  slope: Int8Array;
  trees: readonly LeafTree[];
  leaves: Float32Array;
  petals: Float32Array;
}

type LeafSpot = readonly [x: number, y: number, tone: number, drawing: number];

interface LeafDice {
  next: () => number;
  bell: () => number;
}

type LeafPlace = Pick<LeafLand, 'width' | 'height' | 'solid' | 'foot' | 'ground'>;

interface SpotFinder {
  cellAt: (x: number, y: number) => number;
  isOpen: (x: number, y: number) => boolean;
  isWet: (x: number, y: number) => boolean;
  isEdge: (x: number, y: number) => boolean;
  walls: (x: number, y: number) => number;
}

interface Scatter {
  land: Omit<LeafLand, 'leaves' | 'petals'>;
  find: SpotFinder;
  dice: LeafDice;
}

export type { LeafDice, LeafLand, LeafPlace, LeafSpot, LeafTree, Scatter, SpotFinder };
