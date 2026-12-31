/* @layer bridge-wasm @kind logic */
import { PATTERN_TILES } from './ground-spikes.constants';

const spotOf = (cell: number, cols: number): number => (Math.floor(cell / cols) % PATTERN_TILES) * PATTERN_TILES + ((cell % cols) % PATTERN_TILES);

export { spotOf };
