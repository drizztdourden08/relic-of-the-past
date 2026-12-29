/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const VITREOUS: CharacterTargetSpec = {
  id: 'target-vitreous',
  name: 'Vitreous',
  kind: 'boss',
  cast: [
    { by: 'sprite', spriteType: 0xbd },
    { by: 'sprite', spriteType: 0xbe },
    { by: 'sprite', spriteType: 0xbf },
  ],
  cells: [
    { from: 'sheet', sheet: 61, palette: 'row5', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x08, 0x09, 0x0a, 0x0b, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x18, 0x19, 0x1a, 0x1b,
      0x20, 0x21, 0x22, 0x23, 0x24, 0x25, 0x28, 0x29, 0x2a, 0x2b, 0x30, 0x31, 0x32, 0x33, 0x34, 0x35, 0x38, 0x39, 0x3a, 0x3b,
    ] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 49, count: 7, at: 1 } },
  ],
  poses: [
    [['s61-04', -8, -8, 16], ['s61-04', 8, -8, 16, 'x'], ['s61-24', -8, 8, 16], ['s61-24', 8, 8, 16, 'x']],
    [['s61-00', -8, -8, 16], ['s61-00', 8, -8, 16, 'x'], ['s61-20', -8, 8, 16], ['s61-20', 8, 8, 16, 'x']],
    [['s61-04', -7, -7, 16], ['s61-04', 7, -7, 16, 'x'], ['s61-24', -7, 7, 16], ['s61-24', 7, 7, 16, 'x']],
    [['s61-0a', -8, -8, 16, 'x'], ['s61-08', 8, -8, 16, 'x'], ['s61-2a', -8, 8, 16, 'x'], ['s61-28', 8, 8, 16, 'x']],
    [['s61-08', -8, -8, 16], ['s61-0a', 8, -8, 16], ['s61-28', -8, 8, 16], ['s61-2a', 8, 8, 16]],
    [['s61-02', -8, -8, 16], ['s61-02', 8, -8, 16, 'x'], ['s61-22', -8, 8, 16], ['s61-22', 8, 8, 16, 'x']],
  ],
  animations: [
    [[2, 16], [0, 48]],
  ],
  screens: ['screen-399'],
};

export { VITREOUS };
