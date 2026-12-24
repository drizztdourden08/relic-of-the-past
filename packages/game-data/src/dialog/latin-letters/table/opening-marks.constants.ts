/* @layer shared-game @kind data */
import type { ExtraGlyph } from '../../extra-glyph.type';

/** The opening marks of Spanish: the font's own ! and ? turned upside down. */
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
