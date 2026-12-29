/* @layer shared-game-data @kind types */
type MapSign = ' ' | 'u' | 'l' | 'b' | '~' | 'w' | 'o' | '=' | '>' | 't' | '*' | 'p';

type MapRows = readonly string[];

type MapCell = readonly [x: number, y: number];

type MapRun = readonly [y: number, fromX: number, toX: number];

export type { MapCell, MapRows, MapRun, MapSign };
