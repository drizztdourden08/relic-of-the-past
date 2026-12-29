/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const STORYTELLER_GHOST: CharacterTargetSpec = {
  id: 'target-storyteller-ghost',
  name: 'Ghostly Storyteller',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x28 },
  ],
  cells: [
    { from: 'sheet', sheet: 75, palette: 'row4', tiles: [0x04, 0x05, 0x14, 0x15] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s75-04', 0, 0, 16]],
    [['s75-04', 0, 0, 16, 'x']],
  ],
  animations: [
    [[0, 16], [1, 16]],
  ],
  screens: ['screen-453'],
};

export { STORYTELLER_GHOST };
