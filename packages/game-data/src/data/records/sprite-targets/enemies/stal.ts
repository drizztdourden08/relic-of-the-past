/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const STAL: CharacterTargetSpec = {
  id: 'target-stal',
  name: 'Stal',
  kind: 'enemy',
  cast: [
    { by: 'sprite', spriteType: 0xd3 },
  ],
  cells: [
    { from: 'streamed', sheet: 11, high: true, palette: 'row6', tiles: [0x04, 0x05, 0x14, 0x15, 0x30] },
  ],
  palettes: [
    { id: 'row6', row: 6, label: 'Row 6', followsGame: true, source: { table: 'spriteMisc', first: 56, count: 7, at: 9 } },
  ],
  poses: [
    [['h11-04', 0, 0, 16], ['h11-30', 4, 13, 8]],
    [['h11-04', 0, 0, 16], ['h11-30', 4, 12, 8]],
    [['h11-04', 0, 0, 16], ['h11-30', 4, 11, 8]],
  ],
  animations: [
    [[2, 4], [1, 4], [0, 8], [1, 4]],
  ],
  screens: [
    'screen-270', 'screen-310', 'screen-263', 'screen-271', 'screen-279', 'screen-295', 'screen-311', 'screen-272',
    'screen-296', 'screen-297', 'screen-298', 'screen-314',
  ],
};

export { STAL };
