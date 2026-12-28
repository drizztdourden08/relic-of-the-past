/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const ARRGHUS: CharacterTargetSpec = {
  id: 'target-arrghus',
  name: 'Arrghus',
  kind: 'boss',
  cast: [
    { by: 'sprite', spriteType: 0x8c },
    { by: 'sprite', spriteType: 0x8d },
  ],
  cells: [
    { from: 'sheet', sheet: 57, palette: 'row6', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x20, 0x21, 0x22, 0x23, 0x24, 0x25, 0x28, 0x29,
      0x30, 0x31, 0x32, 0x33, 0x34, 0x35, 0x38, 0x39,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 140, count: 7, at: 1 } },
  ],
  poses: [
    [
      ['s57-02', -8, -4, 16], ['s57-02', 8, -4, 16, 'x'], ['s57-22', -8, 12, 16], ['s57-22', 8, 12, 16, 'x'],
      ['s57-28', 0, 24, 16],
    ],
    [
      ['s57-02', -8, -4, 16], ['s57-02', 8, -4, 16, 'x'], ['s57-22', -8, 12, 16], ['s57-22', 8, 12, 16, 'x'],
      ['s57-28', 0, 24, 16, 'x'],
    ],
    [
      ['s57-04', -8, -4, 16], ['s57-04', 8, -4, 16, 'x'], ['s57-24', -8, 12, 16], ['s57-24', 8, 12, 16, 'x'],
      ['s57-28', 0, 24, 16, 'x'],
    ],
    [
      ['s57-00', -8, -4, 16], ['s57-00', 8, -4, 16, 'x'], ['s57-20', -8, 12, 16], ['s57-20', 8, 12, 16, 'x'],
      ['s57-28', 0, 24, 16, 'x'],
    ],
    [
      ['s57-04', -8, -4, 16], ['s57-04', 8, -4, 16, 'x'], ['s57-24', -8, 12, 16], ['s57-24', 8, 12, 16, 'x'],
      ['s57-28', 0, 24, 16],
    ],
    [
      ['s57-00', -8, -4, 16], ['s57-00', 8, -4, 16, 'x'], ['s57-20', -8, 12, 16], ['s57-20', 8, 12, 16, 'x'],
      ['s57-28', 0, 24, 16],
    ],
  ],
  animations: [],
  screens: ['screen-319'],
};

export { ARRGHUS };
