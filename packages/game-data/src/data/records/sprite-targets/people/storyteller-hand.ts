/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const STORYTELLER_HAND: CharacterTargetSpec = {
  id: 'target-storyteller-hand',
  name: 'Hand-Shaped Storyteller',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0x28 },
  ],
  cells: [
    { from: 'sheet', sheet: 75, palette: 'row5', tiles: [0x24, 0x25, 0x34, 0x35] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 } },
  ],
  poses: [
    [['s75-24', 0, 0, 16]],
    [['s75-24', 0, 0, 16, 'x']],
  ],
  animations: [
    [[0, 16], [1, 16]],
  ],
  screens: ['screen-485'],
};

export { STORYTELLER_HAND };
