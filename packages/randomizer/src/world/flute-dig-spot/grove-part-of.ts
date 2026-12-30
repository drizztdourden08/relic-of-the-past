/* @layer shared-game @kind logic */
import { itemAt } from '../../checked-access';
import { GROVE_COLUMNS, GROVE_ROWS } from './flute-dig-spot.constants';
import type { GroveBand } from './flute-dig-spot.type';

const bandOf = (bands: readonly GroveBand[], at: number): string => (bands.find(({ from }) => at >= from) ?? itemAt(bands, 0)).name;

const grovePartOf = (row: number, column: number): string => `${bandOf(GROVE_ROWS, row)}-${bandOf(GROVE_COLUMNS, column)}`;

export { grovePartOf };
