/* @layer shared-game-data @kind types */
type BorderSide = 'right' | 'below';

type BorderMend = 'color' | 'mist' | 'piece' | 'edge' | 'veil';

type BorderStretch = readonly [first: number, last: number];

interface MendedStretch {
  at: BorderStretch;
  by: BorderMend;
}

interface BorderFit {
  from: number;
  to: number;
  side: BorderSide;
  length: number;
  meets: readonly BorderStretch[];
  mends?: readonly MendedStretch[];
}

interface BorderSpot {
  from: number;
  to: number;
  rect: readonly [x: number, y: number, width: number, height: number];
  by: BorderMend;
  why: string;
  mended: boolean;
}

interface BorderFitFile {
  version: number;
  borders: readonly BorderFit[];
  spots: readonly BorderSpot[];
}

export type { BorderFit, BorderFitFile, BorderMend, BorderSide, BorderSpot, BorderStretch, MendedStretch };
