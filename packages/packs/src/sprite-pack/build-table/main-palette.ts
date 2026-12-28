/* @layer shared-storage @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';

const mainPalette = ({ cells, palettes }: SpriteTargetRecord): string => {
  const cellsIn = (id: string): number => cells.filter(({ palette }) => palette === id).length;
  return palettes.reduce((most, { id }) => (cellsIn(id) > cellsIn(most) ? id : most), palettes[0]?.id ?? '');
};

export { mainPalette };
