/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const VITREOUS_EYES: CharacterTargetSpec = {
  id: 'target-vitreous-eyes',
  name: 'Vitreous\'s Small Eyes',
  kind: 'object',
  partOf: ['target-vitreous'],
  cast: [
    { by: 'sprite', spriteType: 0xbd },
    { by: 'sprite', spriteType: 0xbe },
    { by: 'sprite', spriteType: 0xbf },
  ],
  cells: [
    { from: 'sheet', sheet: 61, palette: 'row5', tiles: [0x06, 0x07, 0x16, 0x17, 0x26, 0x27, 0x36, 0x37] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 49, count: 7, at: 1 } },
  ],
  poses: [
    [['s61-26', 1, 0, 16]],
    [['s61-06', 1, 0, 16]],
  ],
  animations: [],
  screens: ['screen-399'],
};

export { VITREOUS_EYES };
