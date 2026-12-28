/* @layer shared-storage @kind logic */
import type { ExtractedTarget } from '@rotp/asset-extraction';
import type { GamePalettes } from './sprite-check.type';

const PALETTE_COLORS = 15;

const EMPTY_COLOR = '#000000';

const gamePalettesOf = (art: ReadonlyMap<string, ExtractedTarget>): GamePalettes => (target, palette) => {
  const found = art.get(target)?.palettes.find(({ id }) => id === palette);
  if (!found) return null;
  return Array.from({ length: PALETTE_COLORS }, (_, at) => found.colors[at + 1 - found.at] ?? EMPTY_COLOR);
};

export { gamePalettesOf };
