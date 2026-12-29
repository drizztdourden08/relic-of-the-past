/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const HELMASAUR_KINGS_FIREBALL: CharacterTargetSpec = {
  id: 'target-helmasaur-kings-fireball',
  name: 'Helmasaur King\'s Fireball',
  kind: 'object',
  partOf: ['target-helmasaur-king'],
  cast: [
    { by: 'sprite', spriteType: 0x92 },
    { by: 'sprite', spriteType: 0x70 },
  ],
  cells: [
    { from: 'sheet', sheet: 62, palette: 'row1', tiles: [0x0a, 0x0b, 0x0c, 0x0d, 0x1a, 0x1b, 0x1c, 0x1d] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['s62-0c', 0, 0, 16]],
    [['s62-0c', 0, 0, 16, 'x']],
    [['s62-0a', 0, 0, 16, 'x']],
    [['s62-0a', 0, 0, 16]],
  ],
  animations: [
    [[0, 4], [1, 4]],
    [[3, 4], [2, 4]],
  ],
  screens: ['screen-373'],
};

export { HELMASAUR_KINGS_FIREBALL };
