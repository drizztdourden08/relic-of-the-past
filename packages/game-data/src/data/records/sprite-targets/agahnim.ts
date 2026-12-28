/* @layer shared-game @kind data */
import type { PersonTargetSpec } from '../../sprite-targets/person-target';

const AGAHNIM: PersonTargetSpec = {
  id: 'target-agahnim',
  name: 'Agahnim',
  kind: 'boss',
  cast: [
    { by: 'sprite', spriteType: 0x7a },
    { by: 'sprite', spriteType: 0xc1 },
  ],
  sheets: [
    { sheet: 26, palette: 'row5', big: [0x140, 0x142] },
    { sheet: 61, palette: 'row5', big: [0x140, 0x142] },
    { sheet: 66, palette: 'row5', big: [0x180, 0x182, 0x184, 0x186, 0x188, 0x18a, 0x18c, 0x18e] },
    { sheet: 66, palette: 'row5', big: [0x1a0, 0x1a2, 0x1a4, 0x1a6, 0x1a8, 0x1aa, 0x1ac, 0x1ae] },
    { sheet: 67, palette: 'row5', big: [0x1c0, 0x1c2, 0x1c4, 0x1c6, 0x1cc, 0x1ce] },
    { sheet: 67, palette: 'row5', big: [0x1e0, 0x1e2, 0x1e4, 0x1e6, 0x1ec, 0x1ee] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 98, count: 7, at: 1 } },
  ],
  poses: [],
  animations: [],
  screens: ['screen-106', 'screen-110', 'screen-324'],
};

export { AGAHNIM };
