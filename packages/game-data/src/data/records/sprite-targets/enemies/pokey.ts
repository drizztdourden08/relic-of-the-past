/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const POKEY: CharacterTargetSpec = {
  id: 'target-pokey',
  name: 'Pokey',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0xc7 },
  ],
  cells: [
    { from: 'sheet', sheet: 39, palette: 'row6', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x10, 0x11, 0x12, 0x13, 0x20, 0x21, 0x22, 0x23, 0x30, 0x31, 0x32, 0x33,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 77, count: 7, at: 1 } },
  ],
  poses: [
    [['s39-22', 0, -24, 16], ['s39-20', 0, -16, 16], ['s39-20', 0, -8, 16], ['s39-20', 0, 0, 16]],
    [['s39-02', 0, -15, 16], ['s39-00', 0, -10, 16], ['s39-00', 0, -5, 16], ['s39-00', 0, 0, 16]],
    [['s39-02', 0, -18, 16], ['s39-00', 0, -12, 16], ['s39-00', 0, -6, 16], ['s39-00', 0, 0, 16]],
    [['s39-22', 0, -21, 16], ['s39-20', 0, -14, 16], ['s39-20', 0, -7, 16], ['s39-20', 0, 0, 16]],
    [['s39-02', 0, -12, 16], ['s39-00', 0, -8, 16], ['s39-00', 0, -4, 16], ['s39-00', 0, 0, 16]],
  ],
  animations: [],
  screens: ['screen-317', 'screen-326', 'screen-328', 'screen-338', 'screen-428', 'screen-437'],
};

export { POKEY };
