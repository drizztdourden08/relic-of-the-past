/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const HOARDERS_COVER: CharacterTargetSpec = {
  id: 'target-hoarders-cover',
  name: 'Hoarder\'s Cover',
  kind: 'object',
  partOf: ['target-hoarder', 'target-rupee-crab'],
  cast: [
    { by: 'sprite', spriteType: 0x17 },
    { by: 'sprite', spriteType: 0x3e },
  ],
  cells: [
    { from: 'streamed', sheet: 1, high: true, palette: 'row6', tiles: [0x04, 0x05, 0x06, 0x07, 0x14, 0x15, 0x16, 0x17] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteMisc', first: 42, count: 7, at: 9 } },
  ],
  poses: [
    [['h1-06', 0, 0, 16]],
    [['h1-04', 0, 0, 16]],
  ],
  animations: [],
  screens: ['screen-028', 'screen-058', 'screen-051', 'screen-052', 'screen-074'],
};

export { HOARDERS_COVER };
