/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const OCTOBALLOON_BABY: CharacterTargetSpec = {
  id: 'target-octoballoon-baby',
  name: 'Baby Octoballoon',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x10 },
  ],
  cells: [
    { from: 'sheet', sheet: 12, palette: 'row6', tiles: [0x3d] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 7, count: 7, at: 1 } },
  ],
  poses: [
    [['s12-3d', 0, 0, 8]],
  ],
  animations: [],
  screens: ['screen-098'],
};

export { OCTOBALLOON_BABY };
