/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const MANTLE: CharacterTargetSpec = {
  id: 'target-mantle',
  name: 'Ornamental Shelf',
  kind: 'object',
  cast: [
    { by: 'sprite', spriteType: 0xee },
    { by: 'sprite', spriteType: 0x73, when: { subtype: 2 } },
    { by: 'scene', scene: 'credits', entry: 1 },
  ],
  cells: [
    { from: 'sheet', sheet: 71, palette: 'row0', tiles: [0x2c, 0x2d, 0x2e, 0x2f, 0x3c, 0x3d, 0x3e, 0x3f] },
    { from: 'sheet', sheet: 93, palette: 'row0', tiles: [
      0x0c, 0x0d, 0x0e, 0x0f, 0x1c, 0x1d, 0x1e, 0x1f, 0x2c, 0x2d, 0x2e, 0x2f, 0x3c, 0x3d, 0x3e, 0x3f,
    ] },
  ],
  palettes: [
    { id: 'row0', row: 0, label: 'Row 0', followsGame: true, source: { table: 'spriteAux3', first: 0, count: 7, at: 1 } },
  ],
  poses: [
    [['s71-2c', 0, 0, 16], ['s71-2c', 16, 0, 16, 'x'], ['s71-2e', 0, 16, 16], ['s71-2e', 16, 16, 16, 'x']],
    [
      ['s93-2c', 32, 16, 16, 'x'], ['s93-2e', 16, 16, 16], ['s93-2c', 0, 16, 16], ['s93-0c', 32, 0, 16, 'x'],
      ['s93-0e', 16, 0, 16], ['s93-0c', 0, 0, 16],
    ],
  ],
  animations: [],
  screens: ['screen-103', 'screen-119'],
};

export { MANTLE };
