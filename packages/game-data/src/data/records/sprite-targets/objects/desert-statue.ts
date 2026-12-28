/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const DESERT_STATUE: CharacterTargetSpec = {
  id: 'target-desert-statue',
  name: 'Desert Statue',
  kind: 'object',
  cast: [
    { by: 'sprite', spriteType: 0x57 },
    { by: 'scene', scene: 'credits', entry: 3 },
  ],
  cells: [
    { from: 'sheet', sheet: 18, palette: 'row0', tiles: [0x0e, 0x0f, 0x1e, 0x1f, 0x2e, 0x2f, 0x3e, 0x3f] },
  ],
  palettes: [
    { id: 'row0', row: 0, label: 'Row 0', followsGame: true, source: { table: 'spriteAux3', first: 7, count: 7, at: 1 } },
  ],
  poses: [
    [['s18-0e', -8, -8, 16], ['s18-0e', 8, -8, 16, 'x'], ['s18-2e', -8, 8, 16], ['s18-2e', 8, 8, 16, 'x']],
  ],
  animations: [],
  screens: ['screen-034'],
};

export { DESERT_STATUE };
