/* @layer bridge-wasm @kind logic */
import { SPECIAL_AREA_BASE, SUB_SCREEN, WORLD_SCREEN_COUNT } from './overworld-entrances.constants';
import type { SubScreenPos } from './overworld-entrances.type';

const resolveToSubScreen = (heads: Uint8Array | null, area: number, bigRow: number, bigCol: number): SubScreenPos => {
  const cell = area % WORLD_SCREEN_COUNT;
  if (area >= SPECIAL_AREA_BASE || heads?.[cell] !== cell) return { area, gridRow: bigRow, gridCol: bigCol };
  const isBig = heads.some((h, i) => h === cell && i !== cell);
  if (!isBig || (bigRow < SUB_SCREEN && bigCol < SUB_SCREEN)) return { area, gridRow: bigRow, gridCol: bigCol };
  const subRow = bigRow >= SUB_SCREEN ? 1 : 0;
  const subCol = bigCol >= SUB_SCREEN ? 1 : 0;
  return {
    area: (area - cell) + (((((cell >> 3) & 7) + subRow) << 3) | ((cell & 7) + subCol)),
    gridRow: bigRow - subRow * SUB_SCREEN,
    gridCol: bigCol - subCol * SUB_SCREEN,
  };
};

export { resolveToSubScreen };
