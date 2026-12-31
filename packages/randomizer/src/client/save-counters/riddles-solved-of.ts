/* @layer bridge-wasm @kind logic */
import { RIDDLE_MASK } from './save-counters.constants';

const riddlesSolvedOf = (riddleByte: number): number => Math.max(0, (riddleByte % RIDDLE_MASK) - 1);

export { riddlesSolvedOf };
