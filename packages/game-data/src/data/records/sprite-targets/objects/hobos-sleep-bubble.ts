/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const HOBOS_SLEEP_BUBBLE: CharacterTargetSpec = {
  id: 'target-hobos-sleep-bubble',
  name: 'Hobo\'s Sleep Bubble',
  kind: 'object',
  partOf: ['target-hobo'],
  cast: [
    { by: 'sprite', spriteType: 0x2b },
  ],
  cells: [
    { from: 'sheet', sheet: 55, palette: 'row4', tiles: [0x29, 0x2a, 0x39] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s55-39', 0, 0, 8]],
    [['s55-29', 0, 0, 8]],
    [['s55-2a', 0, 0, 8]],
  ],
  animations: [
    [[1, 16], [0, 16]],
    [[2, 15], [0, 16]],
  ],
  screens: ['screen-036'],
};

export { HOBOS_SLEEP_BUBBLE };
