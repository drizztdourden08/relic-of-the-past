/* @layer renderer-hud @kind constants */
const SUNUP = 6;

const SUNDOWN = 20;

const DUSK_REACH = 1.9;

const FRAMES_AN_HOUR = 60;

const SUN_RAYS = 8;

const FULL_TURN = Math.PI * 2;

const SUN_CELLS: readonly string[] = [
  '....#....',
  '.#.....#.',
  '...###...',
  '..#####..',
  '#.#####.#',
  '..#####..',
  '...###...',
  '.#.....#.',
  '....#....',
];

const MOON_CELLS: readonly string[] = [
  '..###..',
  '.###...',
  '###....',
  '###....',
  '###...#',
  '.#####.',
  '..###..',
];

const STAR_CELLS: readonly (readonly [number, number])[] = [
  [0.1, 0.5], [0.2, 0.16], [0.34, 0.42], [0.47, 0.1], [0.62, 0.34], [0.76, 0.12], [0.88, 0.44],
];

const DUSK_BANDS: readonly { from: number; paint: 'haze' | 'dusk'; share: number }[] = [
  { from: 0, paint: 'haze', share: 0.9 }, { from: 0.35, paint: 'dusk', share: 0.45 }, { from: 0.6, paint: 'dusk', share: 0.85 },
];

const HILL_CELLS: readonly number[] = [3, 3, 2, 2, 3, 4, 4, 3, 2, 2, 3, 3, 4, 3];

export { DUSK_BANDS, DUSK_REACH, FRAMES_AN_HOUR, FULL_TURN, HILL_CELLS, MOON_CELLS, STAR_CELLS, SUNDOWN, SUNUP, SUN_CELLS, SUN_RAYS };
