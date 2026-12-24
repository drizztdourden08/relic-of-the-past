/* @layer shared-game @kind data */
import type { ExtraGlyph } from '../../extra-glyph.type';

const OPENING_MARKS: readonly ExtraGlyph[] = [
  {
    char: '¡',
    width: 3,
    rows: [
      '        ',
      '...     ',
      '.#.     ',
      '.#.     ',
      '...     ',
      '.#.     ',
      '.#.     ',
      '.#.     ',
      '.#.     ',
      '.#.     ',
      '.#.     ',
      '.#.     ',
      '.#.     ',
      '...     ',
      '        ',
      '        ',
    ],
  },
  {
    char: '¿',
    width: 7,
    rows: [
      '        ',
      '  ...   ',
      '  .#.   ',
      '  .#.   ',
      '  ...   ',
      '  .#.   ',
      ' ..#.   ',
      '..#.... ',
      '.#...#. ',
      '.#...#. ',
      '.#...#. ',
      '.#...#. ',
      '..###.. ',
      ' .....  ',
      '        ',
      '        ',
    ],
  },
];

export { OPENING_MARKS };
