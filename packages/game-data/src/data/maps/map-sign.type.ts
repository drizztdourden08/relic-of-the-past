/* @layer shared-game-data @kind types */
/**
 * What one cell of 8 by 8 pixels is. A row is a string with one sign per cell; spaces at its end are cut off.
 * ' ' nothing, 'u' upper floor, 'l' lower floor, 'b' both floors, '~' deep water, 'w' shallow water, 'o' pit,
 * '=' stairs, '>' ledge, 't' track of a moving platform, '*' bush, stone or peg, 'p' warp tile.
 */
type MapSign = ' ' | 'u' | 'l' | 'b' | '~' | 'w' | 'o' | '=' | '>' | 't' | '*' | 'p';

type MapRows = readonly string[];

/** A cell of a screen, 0 to 63 from its left and from its top. */
type MapCell = readonly [x: number, y: number];

/** Cells of one row, both ends included. */
type MapRun = readonly [y: number, fromX: number, toX: number];

export type { MapCell, MapRows, MapRun, MapSign };
