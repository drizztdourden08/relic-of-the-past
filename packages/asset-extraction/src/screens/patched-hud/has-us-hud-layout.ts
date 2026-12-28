/* @layer shared-asset-extraction @kind logic */
import type { RomData } from '../../rom/rom-types';
import { readWordRegion } from '../read-word-region';
import { EMPTY_HUD_CELL, HUD_LAYOUT, HUD_LIFE_ROW, HUD_LIFE_ROW_CELL, US_HUD_CELLS } from './patched-hud.constants';

const usHudLayout = (): number[] => {
  const layout = new Array<number>(HUD_LAYOUT.count).fill(EMPTY_HUD_CELL);
  for (const { cell, words } of US_HUD_CELLS) layout.splice(cell, words.length, ...words);
  return layout;
};

const isLifeRowCell = (cell: number): boolean =>
  cell >= HUD_LIFE_ROW_CELL && cell < HUD_LIFE_ROW_CELL + HUD_LIFE_ROW.count;

const hasUsHudLayout = (rom: RomData): boolean => {
  const expected = usHudLayout();
  return readWordRegion(rom, HUD_LAYOUT).every((word, cell) => isLifeRowCell(cell) || word === expected[cell]);
};

export { hasUsHudLayout };
