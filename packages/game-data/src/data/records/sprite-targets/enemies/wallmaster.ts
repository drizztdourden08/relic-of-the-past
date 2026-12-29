/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const WALLMASTER: CharacterTargetSpec = {
  id: 'target-wallmaster',
  name: 'Wallmaster',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x90 },
  ],
  cells: [
    { from: 'sheet', sheet: 35, palette: 'row5', tiles: [
      0x26, 0x27, 0x28, 0x29, 0x2a, 0x2b, 0x2c, 0x2d, 0x2e, 0x2f, 0x36, 0x37, 0x38, 0x39, 0x3a, 0x3b, 0x3c, 0x3d, 0x3e, 0x3f,
    ] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 35, count: 7, at: 1 } },
  ],
  poses: [
    [['s35-2b', -4, 0, 16], ['s35-2f', 12, 0, 8], ['s35-3f', -4, 16, 8], ['s35-2d', 4, 8, 16]],
    [['s35-26', -4, 0, 16], ['s35-2a', 12, 0, 8], ['s35-3a', -4, 16, 8], ['s35-28', 4, 8, 16]],
  ],
  animations: [],
  screens: ['screen-351', 'screen-361', 'screen-369', 'screen-370', 'screen-383', 'screen-397'],
};

export { WALLMASTER };
