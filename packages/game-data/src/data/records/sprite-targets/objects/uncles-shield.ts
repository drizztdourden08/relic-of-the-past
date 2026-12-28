/* @layer shared-game @kind data */
import type { CharacterTargetSpec } from '../../../sprite-targets/character-target';

const UNCLES_SHIELD: CharacterTargetSpec = {
  id: 'target-uncles-shield',
  name: 'Uncle\'s Shield',
  kind: 'object',
  partOf: ['target-uncle'],
  cast: [
    { by: 'sprite', spriteType: 0x73, when: { subtype: 0 } },
    { by: 'scene', scene: 'credits', entry: 5 },
  ],
  cells: [
    { from: 'streamed', sheet: 95, high: true, playerHasIt: true, palette: 'row5', tiles: [
      0x04, 0x05, 0x08, 0x09, 0x14, 0x15, 0x18, 0x19,
    ] },
  ],
  palettes: [
    {
      id: 'row5', row: 5, label: 'Row 5', followsGame: true, source: { table: 'sword', first: 0, count: 3, at: 9 },
      more: [{ table: 'shield', first: 4, count: 4, at: 12 }],
    },
  ],
  poses: [
    [['h95-04', -10, -17, 16]],
    [['h95-08', -6, 0, 16, 'x']],
    [['h95-08', -10, -17, 16]],
  ],
  animations: [],
  screens: ['screen-171', 'screen-204'],
};

export { UNCLES_SHIELD };
