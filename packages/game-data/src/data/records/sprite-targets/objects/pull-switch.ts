/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const PULL_SWITCH: CharacterTargetSpec = {
  id: 'target-pull-switch',
  name: 'Pull Switch',
  kind: 'object',
  cast: [
    { by: 'sprite', spriteType: 0x04 },
    { by: 'sprite', spriteType: 0x05 },
    { by: 'sprite', spriteType: 0x06 },
    { by: 'sprite', spriteType: 0x07 },
  ],
  cells: [
    { from: 'sheet', sheet: 82, palette: 'row0', tiles: [0x0e, 0x0f, 0x1e, 0x1f, 0x2e, 0x2f, 0x3e, 0x3f] },
    { from: 'sheet', sheet: 83, palette: 'row6', tiles: [0x0e, 0x0f, 0x1e, 0x1f, 0x2e, 0x2f, 0x3e, 0x3f] },
  ],
  palettes: [
    { id: 'row0', row: 0, label: 'Row 0', followsGame: true, source: { table: 'dungeonBg', first: 1260, count: 7, at: 9 } },
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteMisc', first: 70, count: 7, at: 9 } },
  ],
  poses: [
    [['s83-2e', 0, -1, 16], ['s83-0e', 0, 0, 16]],
    [['s82-2e', 0, -1, 16], ['s82-0e', 0, 0, 16]],
  ],
  animations: [],
  screens: ['screen-317', 'screen-100', 'screen-357', 'screen-371', 'screen-443', 'screen-170', 'screen-379', 'screen-396'],
};

export { PULL_SWITCH };
