/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { GroundKinds, KindsAround, KindsDraft, KindsStep } from './ground-kinds.type';
import { joinLand } from './join-land';
import { layLooks } from './lay-looks';
import { partThings } from './part-things';
import { readLooks } from './read-looks';

const kindsInSteps = (tiles: AreaTiles, around: KindsAround | null = null): (() => GroundKinds | null) => {
  const { cols, rows } = tiles, width = cols * TILE_PX, height = rows * TILE_PX;
  const draft: KindsDraft = { around, cols, rows, width, height, looks: readLooks(tiles), kinds: new Uint8Array(width * height), entries: new Uint8Array(width * height) };
  const makers = [layLooks, joinLand, partThings];
  const now: { step: KindsStep | null } = { step: null };
  return () => {
    now.step ??= makers.shift()?.(draft) ?? null;
    if (!now.step) return { width, height, kinds: draft.kinds, entries: draft.entries };
    if (now.step()) now.step = null;
    return null;
  };
};

export { kindsInSteps };
