/* @layer shared-features @kind data */
import type { FlyingTilePattern } from './flying-tiles.type';

const FLYING_TILE_PATHS: readonly FlyingTilePattern[] = [
  {
    id: 'spiral',
    level: 'harder',
    wide: [
      '012345',
      '.....6',
      'ijkl.7',
      'h....8',
      'g....9',
      'fedcba',
    ],
    narrow: [
      '012345',
      '.....6',
      'ijkl.7',
      'h....8',
      'g....9',
      'fedcba',
    ],
    waits: [72],
  },
  {
    id: 'snake',
    level: 'original',
    wide: [
      '012345',
      '.....6',
      'cba987',
      'd.....',
      'efghij',
      '.....k',
    ],
    narrow: [
      '012345',
      '.....6',
      'cba987',
      'd.....',
      'efghij',
      '.....k',
    ],
    waits: [60, 60, 60, 60, 60, 60, 160],
  },
  {
    id: 'waves',
    level: 'easy',
    wide: [
      '.12....7',
      '0..3..6.',
      '....45..',
      '.9a....f',
      '8..b..e.',
      '....cd..',
    ],
    narrow: [
      '.01...',
      '2..3..',
      '.45.67',
      '8..9..',
      '.ab.cd',
      'e..f..',
      '....gh',
    ],
    waits: [42, 42, 42, 260],
  },
  {
    id: 'rain',
    level: 'original',
    wide: [
      '0..6..c.',
      '1..7..d.',
      '.2..8..e',
      '.3..9..f',
      '..4..a..',
      '..5..b..',
    ],
    narrow: [
      '0.6.c.',
      '1.7.d.',
      '.4.a.g',
      '.5.b.h',
      '2.8.e.',
      '3.9.f.',
    ],
    waits: [45, 60, 200],
  },
  {
    id: 'clock',
    level: 'original',
    wide: [
      '..b01..',
      '...c...',
      'a..d..2',
      '9..fe.3',
      '8.....4',
      '.......',
      '..765..',
    ],
    narrow: [
      '..70..',
      '.b..8.',
      '6.e..1',
      '5.dc.2',
      '.a..9.',
      '..43..',
    ],
    waits: [60, 140],
  },
];

export { FLYING_TILE_PATHS };
