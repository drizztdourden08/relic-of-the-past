/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const FLUTE_BIRD: CharacterTargetSpec = {
  id: 'target-flute-bird',
  name: 'Flute Bird',
  kind: 'animal',
  cast: [
    { by: 'ancilla', ancilla: 0x27 },
    { by: 'ancilla', ancilla: 0x38 },
    { by: 'scene', scene: 'credits', entry: 2 },
  ],
  cells: [
    { from: 'streamed', sheet: 88, palette: 'row1', tiles: [
      0x02, 0x03, 0x04, 0x05, 0x0e, 0x0f, 0x12, 0x13, 0x14, 0x15, 0x1e, 0x1f,
    ] },
  ],
  palettes: [
    { id: 'row1', row: 1, label: 'Row 1', followsGame: true, source: { table: 'spriteMain', first: 0, count: 15, at: 1 } },
  ],
  poses: [
    [['v88-04', 0, 0, 16]],
    [['v88-02', 0, 0, 16]],
    [['v88-0e', 0, 0, 16]],
    [['v88-04', 0, 0, 16, 'x']],
    [['v88-02', 0, 0, 16, 'x']],
  ],
  animations: [
    [[1, 4], [0, 8]],
  ],
  screens: ['screen-324', 'screen-280', 'screen-031', 'screen-059', 'screen-072'],
};

export { FLUTE_BIRD };
