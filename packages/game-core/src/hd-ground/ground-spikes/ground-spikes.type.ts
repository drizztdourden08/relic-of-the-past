/* @layer bridge-wasm @kind types */
import type { AreaTiles } from '../../shadow-casting/area-tiles';

type SpikeLamp = readonly [x: number, y: number, strength: number];

interface SpikeScene {
  beat: number;
  lamps: ReadonlyMap<number, readonly SpikeLamp[]>;
}

interface FloorPattern {
  words: readonly number[];
  isHere: Uint8Array;
}

interface SpikeFree {
  tiles: AreaTiles;
  inks: Uint8Array | null;
}

interface TileBox {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

interface FloorLayer {
  words: Uint16Array;
  attributes: Uint8Array;
  cols: number;
}

interface LiftedSpikes {
  inks: Uint8Array;
  isOnSliding: (cell: number) => boolean;
}

interface BeatWanted {
  tiles: AreaTiles;
  time: number;
}

export type { BeatWanted, FloorLayer, FloorPattern, LiftedSpikes, SpikeFree, SpikeLamp, SpikeScene, TileBox };
