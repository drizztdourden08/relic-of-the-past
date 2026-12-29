/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const UNCLES_SWORD: CharacterTargetSpec = {
  id: 'target-uncles-sword',
  name: 'Uncle\'s Sword',
  kind: 'object',
  partOf: ['target-uncle'],
  cast: [
    { by: 'sprite', spriteType: 0x73, when: { subtype: 0 } },
    { by: 'scene', scene: 'credits', entry: 5 },
  ],
  cells: [
    { from: 'streamed', sheet: 81, high: true, playerHasIt: true, palette: 'row5', tiles: [0x22] },
    { from: 'streamed', sheet: 94, high: true, playerHasIt: true, palette: 'row5', tiles: [0x10, 0x13, 0x14] },
    { from: 'sheet', sheet: 81, palette: 'row5', tiles: [0x22, 0x32] },
  ],
  palettes: [
    {
      id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 },
      more: [{ table: 'sword', first: 0, count: 3, at: 9 }, { table: 'shield', first: 4, count: 4, at: 12 }],
    },
  ],
  poses: [
    [['h94-10', 15, -12, 8, 'y'], ['h81-22', 15, -4, 8, 'y']],
    [['h81-22', 10, 13, 8, 'y'], ['h94-10', 10, 5, 8, 'y']],
    [['s81-32', 0, 0, 8, 'y'], ['s81-22', 0, 8, 8, 'y']],
    [['h94-13', -9, 7, 8, 'y'], ['h94-14', -1, 7, 8, 'y']],
    [['s81-22', 0, 0, 8], ['s81-32', 0, 8, 8]],
  ],
  animations: [],
  screens: ['screen-171', 'screen-204'],
};

export { UNCLES_SWORD };
