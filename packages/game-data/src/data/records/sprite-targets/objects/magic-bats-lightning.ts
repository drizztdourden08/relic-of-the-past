/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const MAGIC_BATS_LIGHTNING: CharacterTargetSpec = {
  id: 'target-magic-bats-lightning',
  name: 'Magic Bat\'s Lightning',
  kind: 'object',
  partOf: ['target-magic-bat'],
  cast: [
    { by: 'sprite', spriteType: 0x3a },
  ],
  cells: [
    { from: 'sheet', sheet: 29, palette: 'row5', tiles: [0x06, 0x0c, 0x26, 0x3f] },
  ],
  palettes: [
    { id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 0, count: 7, at: 1 } },
  ],
  poses: [
    [['s29-3f', 0, 0, 8]],
    [['s29-26', 0, 0, 8]],
    [['s29-06', 0, 0, 8]],
    [['s29-0c', 0, 0, 8]],
  ],
  animations: [],
  screens: ['screen-181'],
};

export { MAGIC_BATS_LIGHTNING };
