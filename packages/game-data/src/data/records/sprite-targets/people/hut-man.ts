/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const HUT_MAN: CharacterTargetSpec = {
  id: 'target-hut-man',
  name: 'Man in Blind\'s Hut',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x29 },
  ],
  cells: [
    { from: 'sheet', sheet: 79, palette: 'row3', tiles: [0x0c, 0x0d, 0x0e, 0x0f, 0x1c, 0x1d, 0x1e, 0x1f] },
    { from: 'sheet', sheet: 80, palette: 'row3', tiles: [0x0a, 0x0b, 0x1a, 0x1b] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
  ],
  poses: [
    [['s79-0c', 0, -8, 16], ['s80-0a', 0, 0, 16]],
    [['s79-0e', 0, -8, 16], ['s80-0a', 0, 0, 16]],
    [['s79-0e', 0, -8, 16, 'x'], ['s80-0a', 0, 0, 16]],
  ],
  animations: [],
  screens: ['screen-210'],
};

export { HUT_MAN };
