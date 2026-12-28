/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const MAIDEN: CharacterTargetSpec = {
  id: 'target-maiden',
  name: 'Maiden',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0xab },
    { by: 'sprite', spriteType: 0xb7 },
    { by: 'follower', follower: 6 },
    { by: 'scene', scene: 'credits', entry: 0 },
    { by: 'scene', scene: 'intro', entry: 3 },
    { by: 'scene', scene: 'intro', entry: 4 },
  ],
  cells: [
    { from: 'sheet', sheet: 53, palette: 'row6', tiles: [0x00, 0x01, 0x02, 0x03, 0x10, 0x11, 0x12, 0x13] },
    { from: 'sheet', sheet: 85, palette: 'row6', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x0a, 0x0b, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x16, 0x17,
      0x18, 0x19, 0x1a, 0x1b,
    ] },
    { from: 'streamed', sheet: 101, palette: 'row7', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15,
      0x16, 0x17, 0x18, 0x19, 0x1a, 0x1b, 0x1c, 0x1d,
    ] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
    {
      id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 112, count: 7, at: 1 },
      more: [{ table: 'sword', first: 3, count: 3, at: 9 }, { table: 'shield', first: 4, count: 4, at: 12 }],
    },
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 70, count: 7, at: 1 } },
    { id: 'row7', row: 7, label: 'Row 7', followsGame: true, source: { table: 'armor', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['v101-04', 1, -7, 16], ['v101-08', 1, 3, 16]],
    [['v101-00', 80, -39, 16], ['v101-0a', 80, -29, 16]],
    [['v101-04', 1, -7, 16, 'x'], ['v101-08', 1, 3, 16, 'x']],
    [['v101-02', 1, -7, 16], ['v101-0c', 1, 3, 16]],
    [['v101-02', 0, 0, 16], ['v101-0c', 0, 10, 16, 'x']],
    [['v101-00', 0, 0, 16], ['v101-0a', 0, 10, 16, 'x']],
    [['s53-00', 0, 0, 16, 'x'], ['s53-02', 0, 11, 16, 'x']],
    [['s53-00', 0, 0, 16], ['s53-02', 0, 11, 16]],
    [['v101-04', 0, 0, 16], ['v101-06', 0, 10, 16]],
    [['s85-01', 8, 0, 16], ['s85-00', 0, 0, 16]],
    [['v101-04', 0, 0, 16, 'x'], ['v101-06', 0, 10, 16, 'x']],
    [['s85-06', 0, 0, 16], ['s85-08', 0, 10, 16]],
    [['s85-06', 0, 0, 16], ['s85-0a', 0, 9, 16]],
    [['s85-04', 8, 0, 16], ['s85-03', 0, 0, 16]],
  ],
  animations: [
    [[8, 7], [0, 8]],
    [[1, 5], [5, 8]],
    [[3, 4], [4, 8]],
    [[10, 4], [2, 8]],
    [[1, 120], [3, 33], [0, 32]],
  ],
  screens: ['screen-359'],
};

export { MAIDEN };
