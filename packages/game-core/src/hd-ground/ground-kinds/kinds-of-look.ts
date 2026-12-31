/* @layer bridge-wasm @kind logic */
import { DRY_INK } from '../ground-surfaces/ground-surfaces.constants';
import { INK, KIND, ROW_COLORS, WATER_ROW } from './ground-kinds.constants';
import type { PaletteFacts, TileSort } from './ground-kinds.type';

const soilKind = (ink: number, sort: TileSort): number | null => {
  if (sort === 'soil' && (ink === INK.soil || ink === INK.soilDark || ink === DRY_INK.soil || ink === DRY_INK.dark)) return KIND.dirt;
  return ink === INK.soil ? KIND.ledge : null;
};

const inkKind = (ink: number, sort: TileSort, { hasDry, isGrass, isShade }: PaletteFacts): number => {
  if (isGrass[ink]) return KIND.grass;
  if (ink === INK.edge || (hasDry && ink === DRY_INK.edge)) return KIND.edge;
  if (ink === 0 || Math.floor(ink / ROW_COLORS) === WATER_ROW) return KIND.none;
  if (isShade[ink]) return KIND.shade;
  return soilKind(ink, sort) ?? (sort === 'bush' ? KIND.bush : KIND.solid);
};

const tallKind = (ink: number): number => (ink === INK.bladeGap ? KIND.grass : KIND.tall);

const kindsOfLook = (entries: Uint8Array, sort: TileSort, facts: PaletteFacts): Uint8Array => {
  if (sort === 'cut') return new Uint8Array(entries.length).fill(KIND.stub);
  return entries.map((ink) => (sort === 'tall' ? tallKind(ink) : inkKind(ink, sort, facts)));
};

export { kindsOfLook };
