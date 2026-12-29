/* @layer shared-game @kind constants */
import type { DungeonPiece } from './receipt-item-class.type';

const PIECE_BY_BASE: Readonly<Record<string, DungeonPiece>> = {
  'Small Key': 'small-key',
  'Big Key': 'big-key',
  Map: 'map',
  Compass: 'compass',
};

const GOOD_MONEY: ReadonlySet<string> = new Set(['Rupees (50)', 'Rupees (100)', 'Rupees (300)']);

export { GOOD_MONEY, PIECE_BY_BASE };
