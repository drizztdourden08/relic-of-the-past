/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const SPIKE_BLOCK: CharacterTargetSpec = {
  id: 'target-spike-block',
  name: 'Spike Block',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x8a },
  ],
  cells: [
    { from: 'sheet', sheet: 82, palette: 'row6', tiles: [0x26, 0x27, 0x36, 0x37] },
    { from: 'sheet', sheet: 83, palette: 'row6', tiles: [0x26, 0x27, 0x36, 0x37] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteMisc', first: 70, count: 7, at: 9 } },
  ],
  poses: [
    [['s82-26', 0, 0, 16]],
    [['s83-26', 0, 0, 16]],
  ],
  animations: [],
  screens: [
    'screen-331', 'screen-341', 'screen-332', 'screen-347', 'screen-351', 'screen-353', 'screen-355', 'screen-364',
    'screen-369', 'screen-370', 'screen-372', 'screen-374',
  ],
};

export { SPIKE_BLOCK };
