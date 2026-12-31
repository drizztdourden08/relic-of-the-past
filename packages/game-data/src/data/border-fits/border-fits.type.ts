/* @layer shared-game-data @kind types */
type BorderSide = 'right' | 'below';

type BorderMend = 'color' | 'mist' | 'piece' | 'edge';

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

interface BorderFitFile {
  version: number;
  borders: readonly BorderFit[];
}

export type { BorderFit, BorderFitFile, BorderMend, BorderSide, BorderStretch, MendedStretch };
