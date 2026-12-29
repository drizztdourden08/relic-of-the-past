/* @layer renderer-app @kind logic */
import { takenAheadState } from './taken-ahead-state';

const isTakenAhead = (position: number): boolean => takenAheadState.positions.has(position);

export { isTakenAhead };
