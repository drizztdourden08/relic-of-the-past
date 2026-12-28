/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const BALL_AND_CHAIN: CharacterTargetSpec = {
  id: 'target-ball-and-chain',
  name: 'Ball and Chain',
  kind: 'object',
  partOf: ['target-ball-and-chain-trooper'],
  cast: [
    { by: 'sprite', spriteType: 0x6a },
  ],
  cells: [
    { from: 'sheet', sheet: 70, palette: 'row6', tiles: [0x2a, 0x2b, 0x3a, 0x3b, 0x3f] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 7, count: 7, at: 1 } },
  ],
  poses: [
    [['s70-2a', 0, -6, 16], ['s70-3f', 4, -2, 8]],
    [['s70-2a', 1, -20, 16], ['s70-3f', 2, -13, 8], ['s70-3f', 0, -11, 8], ['s70-3f', -2, -8, 8], ['s70-3f', -4, -6, 8]],
    [['s70-2a', 15, -1, 16], ['s70-3f', 15, 1, 8], ['s70-3f', 12, 0, 8], ['s70-3f', 9, -1, 8], ['s70-3f', 6, -2, 8]],
    [['s70-2a', -2, 10, 16], ['s70-3f', 3, 10, 8], ['s70-3f', 3, 7, 8], ['s70-3f', 4, 4, 8], ['s70-3f', 4, 1, 8]],
    [['s70-2a', -13, 3, 16], ['s70-3f', -6, 5, 8], ['s70-3f', -3, 3, 8], ['s70-3f', -1, 1, 8], ['s70-3f', 2, -1, 8]],
  ],
  animations: [
    [[4, 1], [3, 1]],
  ],
  screens: ['screen-133', 'screen-146', 'screen-157'],
};

export { BALL_AND_CHAIN };
