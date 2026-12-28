/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const WITCHS_ASSISTANT: CharacterTargetSpec = {
  id: 'target-witchs-assistant',
  name: 'Witch\'s Assistant',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0xe9 },
    { by: 'scene', scene: 'credits', entry: 7 },
  ],
  cells: [
    { from: 'sheet', sheet: 75, palette: 'row6', tiles: [0x00, 0x01, 0x10, 0x11, 0x20, 0x21] },
  ],
  palettes: [
    {
      id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 70, count: 7, at: 1 },
      more: [{ table: 'sword', first: 0, count: 3, at: 9 }, { table: 'shield', first: 0, count: 4, at: 12 }],
    },
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 70, count: 7, at: 1 } },
  ],
  poses: [
    [['s75-00', 0, -8, 16], ['s75-10', 0, 0, 16]],
    [['s75-00', 0, -8, 16], ['s75-10', 0, 0, 16, 'x']],
  ],
  animations: [
    [[0, 32], [1, 32]],
  ],
  screens: ['screen-220'],
};

export { WITCHS_ASSISTANT };
