/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const ARMOS: CharacterTargetSpec = {
  id: 'target-armos',
  name: 'Armos',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x51 },
  ],
  cells: [
    { from: 'sheet', sheet: 16, palette: 'row6', tiles: [0x00, 0x01, 0x10, 0x11, 0x20, 0x21, 0x30, 0x31] },
  ],
  palettes: [
    {
      id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 133, count: 7, at: 1 },
      more: [{ table: 'sword', first: 3, count: 3, at: 9 }, { table: 'shield', first: 4, count: 4, at: 12 }],
    },
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 7, count: 7, at: 1 } },
  ],
  poses: [
    [['s16-00', 0, -16, 16], ['s16-20', 0, 0, 16]],
  ],
  animations: [],
  screens: ['screen-086', 'screen-096'],
};

export { ARMOS };
