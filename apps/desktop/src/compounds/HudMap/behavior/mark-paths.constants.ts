/* @layer renderer-hud @kind constants */
import type { MapMarkKind } from '../HudMap.type';
import type { MarkPath } from './mark-paths.type';

const ZIGZAG = 'M-14 11H-5V3H4V-5H14V-12';

const CLOSED_CHEST: readonly MarkPath[] = [
  { path: 'M-13-13H13A4 4 0 0 1 17-9V9A4 4 0 0 1 13 13H-13A4 4 0 0 1-17 9V-9A4 4 0 0 1-13-13Z', fill: 'mark', line: 'edge', width: 3 },
  { path: 'M-17-2H17', line: 'edge', width: 3 },
  { path: 'M-4-6H4V3H-4Z', fill: 'edge' },
];

const OPEN_CHEST: readonly MarkPath[] = [
  { path: 'M-17 0V13H17V0ZM-17 0L-12-13H12L17 0', line: 'edge', width: 7 },
  { path: 'M-17 0V13H17V0ZM-17 0L-12-13H12L17 0', line: 'mark', width: 3 },
];

const lock = (hole: string): readonly MarkPath[] => [
  { path: 'M-8-3V-9A8 8 0 0 1 8-9V-3', line: 'edge', width: 8 },
  { path: 'M-8-3V-9A8 8 0 0 1 8-9V-3', line: 'mark', width: 4 },
  { path: 'M-9-4H9A4 4 0 0 1 13 0V12A4 4 0 0 1 9 16H-9A4 4 0 0 1-13 12V0A4 4 0 0 1-9-4Z', fill: 'mark', line: 'edge', width: 2.5 },
  { path: hole, fill: 'edge' },
];

const MARK_PATHS: Readonly<Record<MapMarkKind, readonly MarkPath[]>> = {
  door: [{ path: 'M-7 0A7 7 0 0 1 7 0A7 7 0 0 1-7 0Z', fill: 'mark', line: 'edge', width: 2 }],
  'way-in': [{ path: 'M-11 13V-2A11 11 0 0 1 11-2V13Z', fill: 'mark', line: 'edge', width: 3 }],
  hole: [
    { path: 'M-11 0A11 8 0 0 1 11 0A11 8 0 0 1-11 0Z', fill: 'edge', line: 'mark', width: 4 },
  ],
  warp: [{ path: 'M0-14L12 0 0 14-12 0Z', fill: 'mark', line: 'edge', width: 3 }],
  stairs: [
    { path: ZIGZAG, line: 'edge', width: 10 },
    { path: ZIGZAG, line: 'mark', width: 5 },
  ],
  chest: CLOSED_CHEST,
  'chest-open': OPEN_CHEST,
  'big-chest': CLOSED_CHEST,
  'big-chest-open': OPEN_CHEST,
  'small-key-door': lock('M-3.4 5A3.4 3.4 0 0 1 3.4 5A3.4 3.4 0 0 1-3.4 5Z'),
  'big-key-door': lock('M0-1L6 5 0 11-6 5Z'),
  boss: [
    {
      path: 'M-16-6C-24-10-25-20-20-25-19-17-14-14-9-15A18 18 0 0 1 9-15C14-14 19-17 20-25 25-20 24-10 16-6 18 4 12 8 9 9V17H-9V9C-12 8-18 4-16-6Z',
      fill: 'mark', line: 'edge', width: 2.5,
    },
    { path: 'M-11.4-3A4.4 4.4 0 0 1-2.6-3A4.4 4.4 0 0 1-11.4-3ZM2.6-3A4.4 4.4 0 0 1 11.4-3A4.4 4.4 0 0 1 2.6-3Z', fill: 'edge' },
  ],
};

const MARK_SIZES: Partial<Record<MapMarkKind, number>> = {
  chest: 1.2, 'chest-open': 0.9, 'big-chest': 1.75, 'big-chest-open': 1.3, 'big-key-door': 1.2, 'way-in': 0.8,
};

const HERO_GLOW = 25;

const HERO_PATH: MarkPath = { path: 'M0-20L14 16 0 8-14 16Z', fill: 'mark', line: 'edge', width: 3 };

export { HERO_GLOW, HERO_PATH, MARK_PATHS, MARK_SIZES };
