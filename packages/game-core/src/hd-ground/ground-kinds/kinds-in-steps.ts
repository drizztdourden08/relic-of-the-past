/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { createPairs } from '../ground-surfaces';
import type { GroundParts } from '../ground-surfaces';
import { copiedCorrected } from './copied-corrected';
import { cleanGround } from './clean-ground';
import type { GroundKinds, KindsAround, KindsDraft, KindsStep } from './ground-kinds.type';
import { joinLand } from './join-land';
import { layLooks } from './lay-looks';
import { laySurfaces } from './lay-surfaces';
import { looksInSteps } from './looks-in-steps';
import { openSurface } from './open-surface';
import { partThings } from './part-things';

const draftInSteps = (tiles: AreaTiles, parts: GroundParts, around: KindsAround | null): (() => KindsDraft | null) => {
  const { cols, rows, cgram: palette } = tiles, width = cols * TILE_PX, height = rows * TILE_PX, pixels = width * height;
  const known = around?.ground.surface, pairs = known?.pairs ?? createPairs();
  const next = looksInSteps(tiles, { pairs, parts, hasDry: known?.hasDry ?? null });
  return () => {
    const read = next();
    if (!read) return null;
    const surface = openSurface({ ...read, pixels, pairs, parts, known });
    const entries = new Uint8Array(pixels), wallInks = tiles.corrected ? new Uint8Array(pixels) : entries;
    return { ...read, around, cols, rows, width, height, surface, palette, tiles, kinds: new Uint8Array(pixels), entries, clean: new Uint8Array(pixels), wallInks, hasSpikes: false };
  };
};

const copiedFromCore = (tiles: AreaTiles): AreaTiles => ({ ...tiles, words: tiles.words.slice(), vram: tiles.vram.slice(), cgram: tiles.cgram.slice(), attributes: tiles.attributes.slice(), withoutShadows: tiles.withoutShadows?.slice() ?? null, corrected: copiedCorrected(tiles.corrected) });

const kindsInSteps = (tiles: AreaTiles, parts: GroundParts, around: KindsAround | null = null): (() => GroundKinds | null) => {
  const nextDraft = draftInSteps(copiedFromCore(tiles), parts, around), makers = [layLooks, cleanGround, joinLand, partThings, laySurfaces];
  const now: { draft: KindsDraft | null; step: KindsStep | null } = { draft: null, step: null };
  return () => {
    if (!now.draft) {
      now.draft = nextDraft();
      return null;
    }
    now.step ??= makers.shift()?.(now.draft) ?? null;
    if (!now.step) {
      const { width, height, kinds, entries, clean, wallInks, surface } = now.draft;
      return { width, height, kinds, entries, clean, wallInks, hasSpikes: false, surface };
    }
    if (now.step()) now.step = null;
    return null;
  };
};

export { kindsInSteps };
