/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const TOPPO: CharacterTargetSpec = {
  id: 'target-toppo',
  name: 'Toppo',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0x4d },
  ],
  cells: [
    { from: 'sheet', sheet: 17, palette: 'row4', tiles: [0x00, 0x01, 0x02, 0x03, 0x10, 0x11, 0x12, 0x13] },
  ],
  palettes: [
    { id: 'row4', row: 4, label: 'Row 4', followsGame: true, source: { table: 'spriteMain', first: 45, count: 15, at: 1 } },
  ],
  poses: [
    [['s17-00', 0, 0, 16]],
    [['s17-02', 0, 0, 16, 'x']],
    [['s17-02', 0, 0, 16]],
  ],
  animations: [],
  screens: ['screen-073', 'screen-066'],
};

export { TOPPO };
