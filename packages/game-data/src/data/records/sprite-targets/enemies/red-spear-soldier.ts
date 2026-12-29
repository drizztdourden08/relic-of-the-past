/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const RED_SPEAR_SOLDIER: CharacterTargetSpec = {
  id: 'target-red-spear-soldier',
  name: 'Red Spear Soldier',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x43 },
    { by: 'sprite', spriteType: 0x45 },
    { by: 'scene', scene: 'intro', entry: 3 },
    { by: 'scene', scene: 'intro', entry: 4 },
  ],
  cells: [
    { from: 'sheet', sheet: 73, palette: 'row3', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0e, 0x0f, 0x10, 0x11, 0x12, 0x13, 0x14,
      0x15, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x1b, 0x1c, 0x1e, 0x1f, 0x20, 0x21, 0x22, 0x23, 0x24, 0x25, 0x26, 0x27, 0x28, 0x29,
      0x2a, 0x30, 0x31, 0x32, 0x33, 0x34, 0x35, 0x36, 0x37, 0x38, 0x39, 0x3a,
    ] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
  ],
  poses: [
    [['s73-02', 0, -7, 16, 'x'], ['s73-20', 0, 2, 16, 'x']],
    [['s73-02', 0, -7, 16], ['s73-20', 0, 2, 16]],
    [['s73-02', 0, -8, 16, 'x'], ['s73-0e', 0, 1, 16, 'x']],
    [['s73-04', 0, -7, 16], ['s73-24', 4, 0, 16, 'x'], ['s73-24', -4, 0, 16]],
    [['s73-02', 0, -8, 16, 'x'], ['s73-22', 0, 1, 16, 'x']],
    [['s73-04', 0, -8, 16], ['s73-29', 4, 0, 16, 'x'], ['s73-24', -4, 0, 16]],
    [['s73-04', 0, -8, 16], ['s73-27', 4, 0, 16], ['s73-26', -4, 0, 16]],
    [['s73-04', 0, -7, 16], ['s73-26', 4, 0, 16, 'x'], ['s73-27', -4, 0, 16, 'x']],
    [['s73-02', 0, -8, 16], ['s73-0e', 0, 1, 16]],
    [['s73-02', 0, -8, 16], ['s73-22', 0, 1, 16]],
    [['s73-00', 0, -7, 16], ['s73-06', 4, 0, 16, 'x'], ['s73-06', -4, 0, 16]],
    [['s73-00', 0, -8, 16], ['s73-08', 4, 0, 16, 'x'], ['s73-09', -4, 0, 16, 'x']],
    [['s73-00', 0, -7, 16], ['s73-09', 4, 0, 16], ['s73-08', -4, 0, 16]],
    [['s73-00', 0, -8, 16], ['s73-06', 4, 0, 16, 'x'], ['s73-0b', -4, 0, 16]],
    [['s73-00', 0, -8, 16], ['s73-0e', 0, 1, 16]],
    [['s73-04', 0, -8, 16], ['s73-0e', 0, 1, 16]],
  ],
  animations: [
    [[2, 4], [0, 4], [4, 4], [0, 4]],
    [[3, 4], [6, 4], [7, 4], [5, 4]],
    [[8, 4], [1, 4], [9, 4], [1, 4]],
    [[10, 4], [13, 4], [12, 4], [11, 4]],
    [[14, 24], [8, 8], [15, 24], [8, 36]],
  ],
  screens: [
    'screen-146', 'screen-054', 'screen-077', 'screen-062', 'screen-086', 'screen-031', 'screen-093', 'screen-078',
    'screen-079', 'screen-048', 'screen-080', 'screen-088',
  ],
};

export { RED_SPEAR_SOLDIER };
