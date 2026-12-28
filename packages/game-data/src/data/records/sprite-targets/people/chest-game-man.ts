/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const CHEST_GAME_MAN: CharacterTargetSpec = {
  id: 'target-chest-game-man',
  name: 'Kakariko Gambler',
  kind: 'character',
  cast: [
    { by: 'sprite', spriteType: 0xbb },
  ],
  cells: [
    { from: 'sheet', sheet: 79, palette: 'row6', tiles: [
      0x00, 0x01, 0x02, 0x03, 0x10, 0x11, 0x12, 0x13, 0x20, 0x21, 0x30, 0x31,
    ] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteAux1', first: 70, count: 7, at: 1 } },
  ],
  poses: [
    [['s79-02', 0, -10, 16], ['s79-20', 0, 0, 16]],
    [['s79-00', 0, -10, 16], ['s79-20', 0, 0, 16]],
    [['s79-02', 0, -10, 16, 'x'], ['s79-20', 0, 0, 16]],
  ],
  animations: [
    [[1, 67], [0, 120]],
    [[1, 120], [2, 120]],
  ],
  screens: ['screen-219'],
};

export { CHEST_GAME_MAN };
