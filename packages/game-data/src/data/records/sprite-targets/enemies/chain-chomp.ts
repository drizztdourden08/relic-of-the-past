/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const CHAIN_CHOMP: CharacterTargetSpec = {
  id: 'target-chain-chomp',
  name: 'Chain Chomp',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0xca },
  ],
  cells: [
    { from: 'sheet', sheet: 39, palette: 'row4', tiles: [
      0x06, 0x07, 0x0c, 0x0d, 0x16, 0x17, 0x1c, 0x1d, 0x26, 0x27, 0x28, 0x29, 0x2a, 0x2b, 0x36, 0x37, 0x38, 0x39, 0x3a, 0x3b,
    ] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s39-0c', 0, 0, 16, 'x']],
    [['s39-0c', 0, 0, 16]],
    [['s39-28', 0, 0, 16]],
    [['s39-2a', 0, 0, 16, 'x']],
    [['s39-2a', 0, 0, 16]],
    [['s39-26', 0, 0, 16, 'x']],
    [['s39-26', 0, 0, 16]],
    [['s39-28', 0, 0, 16, 'x']],
    [['s39-06', 0, 0, 16, 'x']],
    [['s39-06', 0, 0, 16]],
  ],
  animations: [
    [[0, 44], [4, 16]],
  ],
  screens: ['screen-428'],
};

export { CHAIN_CHOMP };
