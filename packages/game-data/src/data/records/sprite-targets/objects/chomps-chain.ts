/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const CHOMPS_CHAIN: CharacterTargetSpec = {
  id: 'target-chomps-chain',
  name: 'Chain Chomp\'s Chain',
  kind: 'object',
  partOf: ['target-chain-chomp'],
  cast: [
    { by: 'sprite', spriteType: 0xca },
  ],
  cells: [
    { from: 'sheet', sheet: 39, palette: 'row6', tiles: [0x0b] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 77, count: 7, at: 1 } },
  ],
  poses: [
    [['s39-0b', 516, 4, 8, 'x']],
    [['s39-0b', 4, 4, 8]],
  ],
  animations: [
    [[1, 31], [0, 116]],
  ],
  screens: ['screen-428'],
};

export { CHOMPS_CHAIN };
