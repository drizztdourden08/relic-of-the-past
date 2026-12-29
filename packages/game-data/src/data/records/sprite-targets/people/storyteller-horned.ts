/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const STORYTELLER_HORNED: CharacterTargetSpec = {
  id: 'target-storyteller-horned',
  name: 'Horned Storyteller',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x28 },
  ],
  cells: [
    { from: 'sheet', sheet: 75, palette: 'row5', tiles: [0x0e, 0x0f, 0x1e, 0x1f, 0x2e, 0x2f, 0x3e, 0x3f] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 } },
  ],
  poses: [
    [['s75-0e', 0, 0, 16]],
    [['s75-2e', 0, 0, 16]],
  ],
  animations: [
    [[0, 2], [1, 2]],
  ],
  screens: ['screen-467'],
};

export { STORYTELLER_HORNED };
