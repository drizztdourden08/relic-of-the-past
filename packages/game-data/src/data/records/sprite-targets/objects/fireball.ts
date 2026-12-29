/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const FIREBALL: CharacterTargetSpec = {
  id: 'target-fireball',
  name: 'Fireball',
  kind: 'object',
  partOf: ['target-zora', 'target-dark-zora'],
  cast: [
    { by: 'sprite', spriteType: 0x55 },
    { by: 'sprite', spriteType: 0x56 },
    { by: 'scene', scene: 'credits', entry: 6 },
  ],
  cells: [
    { from: 'common', palette: 'row3', tiles: [0x8d] },
  ],
  palettes: [
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
  ],
  poses: [
    [['c-8d', 0, 0, 8]],
  ],
  animations: [],
  screens: [
    'screen-092', 'screen-088', 'screen-081', 'screen-097', 'screen-098', 'screen-310', 'screen-303', 'screen-311',
    'screen-250', 'screen-299', 'screen-315', 'screen-316',
  ],
};

export { FIREBALL };
