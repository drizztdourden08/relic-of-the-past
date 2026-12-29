/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const FLYING_TILE: CharacterTargetSpec = {
  id: 'target-flying-tile',
  name: 'Flying Floor Tile',
  kind: 'object',
  partOf: ['target-pirogusu'],
  cast: [
    { by: 'sprite', spriteType: 0x94 },
  ],
  cells: [
    { from: 'sheet', sheet: 82, palette: 'row0', tiles: [0x03, 0x13] },
  ],
  palettes: [
    { id: 'row0', row: 0, label: 'Row 0', followsGame: true, source: { table: 'dungeonBg', first: 540, count: 7, at: 9 } },
  ],
  poses: [
    [['s82-13', 0, 0, 8], ['s82-13', 8, 0, 8, 'x'], ['s82-13', 0, 8, 8, 'y'], ['s82-13', 8, 8, 8, 'xy']],
    [['s82-03', 0, 0, 8], ['s82-03', 8, 0, 8, 'x'], ['s82-03', 0, 8, 8, 'y'], ['s82-03', 8, 8, 8, 'xy']],
  ],
  animations: [
    [[1, 4], [0, 4]],
  ],
  screens: ['screen-139', 'screen-397'],
};

export { FLYING_TILE };
