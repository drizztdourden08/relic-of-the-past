/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const FAKE_SWORD: CharacterTargetSpec = {
  id: 'target-fake-sword',
  name: 'Fake Master Sword',
  kind: 'object',
  cast: [
    { by: 'sprite', spriteType: 0xe8 },
  ],
  cells: [
    { from: 'sheet', sheet: 17, palette: 'row4', tiles: [0x34, 0x35] },
    { from: 'streamed', sheet: 54, palette: 'row4', tiles: [0x34] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s17-34', 4, 0, 8], ['s17-35', 4, 8, 8]],
    [['v54-34', 4, 0, 8]],
  ],
  animations: [],
  screens: ['screen-028'],
};

export { FAKE_SWORD };
