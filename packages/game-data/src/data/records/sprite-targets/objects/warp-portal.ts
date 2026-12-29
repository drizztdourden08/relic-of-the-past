/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const WARP_PORTAL: CharacterTargetSpec = {
  id: 'target-warp-portal',
  name: 'Mirror Portal',
  kind: 'object',
  cast: [
    { by: 'sprite', spriteType: 0x6c },
  ],
  cells: [
    { from: 'streamed', sheet: 1, high: true, palette: 'row2', tiles: [0x0c, 0x0d, 0x1c, 0x1d] },
  ],
  palettes: [
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
  ],
  poses: [
    [['h1-0c', 0, 0, 16]],
  ],
  animations: [],
  screens: ['screen-072'],
};

export { WARP_PORTAL };
