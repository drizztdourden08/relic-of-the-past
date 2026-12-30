/* @layer shared-game @kind logic */
import { EAST_FROM, MIDDLE_COLUMN_FROM, MIDDLE_ROW_FROM, SOUTH_FROM } from './flute-dig-spot.constants';

const grovePartOf = (row: number, column: number): string => {
  const height = row < MIDDLE_ROW_FROM ? 'north' : row < SOUTH_FROM ? 'middle' : 'south';
  const width = column < MIDDLE_COLUMN_FROM ? 'west' : column < EAST_FROM ? 'middle' : 'east';
  return `${height}-${width}`;
};

export { grovePartOf };
