/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const DARK_ZORA: CharacterTargetSpec = {
  id: 'target-dark-zora',
  name: 'Dark World Zora',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x55 },
  ],
  cells: [
    { from: 'sheet', sheet: 24, palette: 'row1', tiles: [0x24, 0x25, 0x26, 0x27, 0x34, 0x35, 0x36, 0x37] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 60, count: 15, at: 1 } },
  ],
  poses: [
    [['s24-24', 0, -3, 16]],
    [['s24-26', 0, -3, 16]],
  ],
  animations: [],
  screens: ['screen-310', 'screen-303', 'screen-311', 'screen-250', 'screen-299', 'screen-315', 'screen-316'],
};

export { DARK_ZORA };
