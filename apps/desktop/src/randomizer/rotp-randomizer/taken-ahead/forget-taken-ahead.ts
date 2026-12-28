/* @layer renderer-app @kind logic */
import { takenAheadState } from './taken-ahead-state';

const forgetTakenAhead = (): void => {
  takenAheadState.positions.clear();
  takenAheadState.read = false;
};

export { forgetTakenAhead };
