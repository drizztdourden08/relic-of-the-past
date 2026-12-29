/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const DIGGING_SHOVEL: CharacterTargetSpec = {
  id: 'target-digging-shovel',
  name: 'Digging Game Shovel',
  kind: 'object',
  partOf: ['target-digging-man'],
  cast: [
    { by: 'sprite', spriteType: 0xd5 },
  ],
  cells: [
    { from: 'sheet', sheet: 42, palette: 'row6', tiles: [0x16] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 7, count: 7, at: 1 } },
  ],
  poses: [
    [['s42-16', 4, 9, 8]],
  ],
  animations: [],
  screens: ['screen-249'],
};

export { DIGGING_SHOVEL };
