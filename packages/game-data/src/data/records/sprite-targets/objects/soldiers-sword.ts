/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const SOLDIERS_SWORD: CharacterTargetSpec = {
  id: 'target-soldiers-sword',
  name: 'Soldiers\' Sword',
  kind: 'object',
  partOf: ['target-blue-soldier', 'target-green-soldier', 'target-assault-soldier'],
  cast: [
    { by: 'sprite', spriteType: 0x41 },
    { by: 'sprite', spriteType: 0x42 },
    { by: 'sprite', spriteType: 0x44 },
    { by: 'scene', scene: 'intro', entry: 3 },
    { by: 'scene', scene: 'intro', entry: 4 },
  ],
  cells: [
    { from: 'sheet', sheet: 73, palette: 'row4', tiles: [0x2e, 0x2f, 0x3e, 0x3f] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
    {
      id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 21, count: 7, at: 1 },
      more: [{ table: 'sword', first: 3, count: 3, at: 9 }, { table: 'shield', first: 4, count: 4, at: 12 }],
    },
  ],
  poses: [
    [['s73-3f', -3, 8, 8], ['s73-2f', -11, 8, 8]],
    [['s73-3e', 12, -8, 8], ['s73-2e', 12, -16, 8]],
    [['s73-3f', 13, 8, 8, 'x'], ['s73-2f', 21, 8, 8, 'x']],
    [['s73-2e', -4, 22, 8, 'y'], ['s73-3e', -4, 14, 8, 'y']],
    [['s73-3e', 13, 2, 8, 'y'], ['s73-2e', 13, 10, 8, 'y']],
    [['s73-3f', 13, 8, 8, 'x'], ['s73-2f', -491, 8, 8, 'x']],
  ],
  animations: [
    [[3, 20], [0, 15], [1, 49], [2, 15]],
    [[4, 16], [1, 16]],
  ],
  screens: [
    'screen-119', 'screen-146', 'screen-122', 'screen-124', 'screen-127', 'screen-128', 'screen-135', 'screen-150',
    'screen-153', 'screen-077', 'screen-054', 'screen-062',
  ],
};

export { SOLDIERS_SWORD };
