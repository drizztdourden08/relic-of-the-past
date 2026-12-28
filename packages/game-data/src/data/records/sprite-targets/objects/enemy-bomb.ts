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
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 75, count: 15, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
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
