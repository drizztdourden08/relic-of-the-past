/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const ENEMY_BOMB: CharacterTargetSpec = {
  id: 'target-enemy-bomb',
  name: 'Enemy Bomb',
  kind: 'object',
  partOf: ['target-bomb-soldier', 'target-hinox'],
  cast: [
    { by: 'sprite', spriteType: 0x4a },
    { by: 'sprite', spriteType: 0x11 },
  ],
  cells: [
    { from: 'streamed', sheet: 10, high: true, palette: 'row4', tiles: [0x2e, 0x2f, 0x3e, 0x3f] },
  ],
  palettes: [
    {
      id: 'row0', row: 0, label: 'Row 0', followsGame: true, source: { table: 'spriteAux3', first: 21, count: 7, at: 1 },
      more: [{ table: 'spriteMisc', first: 63, count: 7, at: 9 }],
    },
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 60, count: 15, at: 1 } },
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 75, count: 15, at: 1 } },
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 90, count: 15, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
    {
      id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 },
      more: [{ table: 'sword', first: 3, count: 3, at: 9 }, { table: 'shield', first: 4, count: 4, at: 12 }],
    },
    {
      id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 35, count: 7, at: 1 },
      more: [{ table: 'spriteMisc', first: 56, count: 7, at: 9 }],
    },
    { id: 'row7', row: 7, label: 'Row 7', followsGame: true, source: { table: 'armor', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['h10-2e', 0, 0, 16]],
  ],
  animations: [],
  screens: [
    'screen-062', 'screen-279', 'screen-287', 'screen-295', 'screen-272', 'screen-280', 'screen-296', 'screen-304',
    'screen-297', 'screen-290', 'screen-298', 'screen-276',
  ],
};

export { ENEMY_BOMB };
