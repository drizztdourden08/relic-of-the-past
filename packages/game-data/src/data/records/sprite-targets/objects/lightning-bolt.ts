/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const LIGHTNING_BOLT: CharacterTargetSpec = {
  id: 'target-lightning-bolt',
  name: 'Lightning Bolt',
  kind: 'object',
  partOf: ['target-agahnim', 'target-vitreous'],
  cast: [
    { by: 'sprite', spriteType: 0x7a },
    { by: 'sprite', spriteType: 0xc1 },
    { by: 'sprite', spriteType: 0x7b },
    { by: 'sprite', spriteType: 0xbd },
    { by: 'sprite', spriteType: 0xbe },
    { by: 'sprite', spriteType: 0xbf },
    { by: 'scene', scene: 'intro', entry: 3 },
    { by: 'scene', scene: 'intro', entry: 4 },
  ],
  cells: [
    { from: 'sheet', sheet: 61, palette: 'row4', tiles: [0x0c, 0x0d, 0x1c, 0x1d] },
    { from: 'sheet', sheet: 61, palette: 'row0', tiles: [0x0e, 0x0f, 0x1e, 0x1f] },
    { from: 'sheet', sheet: 61, palette: 'row1', tiles: [0x2c, 0x2d, 0x3c, 0x3d] },
    { from: 'sheet', sheet: 61, palette: 'row2', tiles: [0x2e, 0x2f, 0x3e, 0x3f] },
  ],
  palettes: [
    { id: 'row0', row: 0, label: 'Row 0', followsGame: true, source: { table: 'spriteAux3', first: 0, count: 7, at: 1 } },
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
    { id: 'row2', row: 2, label: 'Row 2', followsGame: true, source: { table: 'spriteMain', first: 15, count: 15, at: 1 } },
    { id: 'row3', row: 3, label: 'Row 3', followsGame: true, source: { table: 'spriteMain', first: 30, count: 15, at: 1 } },
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
    {
      id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'spriteAux1', first: 98, count: 7, at: 1 },
      more: [{ table: 'sword', first: 3, count: 3, at: 9 }, { table: 'shield', first: 4, count: 4, at: 12 }],
    },
    {
      id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 126, count: 7, at: 1 },
      more: [{ table: 'spriteMisc', first: 70, count: 7, at: 9 }],
    },
    { id: 'row7', row: 7, label: 'Row 7', followsGame: true, source: { table: 'armor', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['s61-0e', 0, 0, 16, 'x']],
    [['s61-2c', 0, 0, 16, 'x']],
    [['s61-2c', 0, 0, 16]],
    [['s61-2e', 0, 0, 16]],
    [['s61-0c', 0, 0, 16]],
    [['s61-0e', 0, 0, 16]],
    [['s61-2e', 0, 0, 16, 'x']],
    [['s61-0c', 0, 0, 16, 'x']],
  ],
  animations: [],
  screens: ['screen-106', 'screen-399'],
};

export { LIGHTNING_BOLT };
