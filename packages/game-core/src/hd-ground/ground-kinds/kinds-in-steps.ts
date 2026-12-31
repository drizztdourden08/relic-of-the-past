/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { cleanGround } from './clean-ground';
import type { GroundKinds, KindsAround, KindsDraft, KindsStep } from './ground-kinds.type';
import { joinLand } from './join-land';
import { layLooks } from './lay-looks';
import { partThings } from './part-things';
import { readLooks } from './read-looks';

const kindsInSteps = (tiles: AreaTiles, around: KindsAround | null = null): (() => GroundKinds | null) => {
  const { cols, rows, words, cgram } = tiles, width = cols * TILE_PX, height = rows * TILE_PX, numbers = (): Uint8Array => new Uint8Array(width * height);
  const own = { ...tiles, words: words.slice(), cgram: cgram.slice() };
  const draft: KindsDraft = { around, tiles: own, cols, rows, width, height, looks: readLooks(tiles), kinds: numbers(), entries: numbers(), clean: numbers() };
  const makers = [layLooks, cleanGround, joinLand, partThings];
  const now: { step: KindsStep | null } = { step: null };
  return () => {
    now.step ??= makers.shift()?.(draft) ?? null;
    if (!now.step) return { width, height, kinds: draft.kinds, entries: draft.entries, clean: draft.clean };
    if (now.step()) now.step = null;
    return null;
  };
};

export { kindsInSteps };
