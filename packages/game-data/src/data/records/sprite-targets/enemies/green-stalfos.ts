/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const GREEN_STALFOS: CharacterTargetSpec = {
  id: 'target-green-stalfos',
  name: 'Stalfos Skull',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x7c },
  ],
  cells: [
    { from: 'sheet', sheet: 31, palette: 'row6', tiles: [0x02, 0x03, 0x12, 0x13] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 77, count: 7, at: 1 } },
  ],
  poses: [
    [['s31-02', 0, 0, 16, 'x']],
    [['s31-02', 0, 0, 16]],
  ],
  animations: [
    [[1, 115], [0, 20]],
  ],
  screens: ['screen-326', 'screen-434', 'screen-439'],
};

export { GREEN_STALFOS };
