/* @layer shared-storage @kind logic */
import type { SpriteTargetRecord, TargetPalette } from '@rotp/game-data';
import type { SpriteReplacement } from '@rotp/hub-contracts';
import { mainPalette } from './main-palette';

const colorsOfPalette = (
  record: SpriteTargetRecord, { palettes }: Pick<SpriteReplacement, 'palettes'>, { id }: TargetPalette,
): string[] | undefined => {
  const drawnIn = record.cells.some(({ palette }) => palette === id);
  return palettes[id] ?? (drawnIn ? undefined : palettes[mainPalette(record)]);
};

export { colorsOfPalette };
