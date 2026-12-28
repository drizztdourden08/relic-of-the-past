/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const TEKTITE: CharacterTargetSpec = {
  id: 'target-tektite',
  name: 'Tektite',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0xc9 },
  ],
  cells: [
    { from: 'sheet', sheet: 16, palette: 'row3', tiles: [
      0x08, 0x09, 0x0a, 0x0b, 0x18, 0x19, 0x1a, 0x1b, 0x2a, 0x2b, 0x3a, 0x3b,
    ] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s16-2a', -8, 0, 16], ['s16-2a', 8, 0, 16, 'x']],
    [['s16-08', -8, 0, 16], ['s16-08', 8, 0, 16, 'x']],
    [['s16-0a', -8, 0, 16], ['s16-0a', 8, 0, 16, 'x']],
  ],
  animations: [
    [[1, 16], [2, 16]],
  ],
  screens: ['screen-075', 'screen-059'],
};

export { TEKTITE };
