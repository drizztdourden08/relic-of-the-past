/* @layer renderer-app @kind logic */
import { setApTakenAhead } from '@rotp/randomizer';
import { takenAheadState } from './taken-ahead-state';

const passTakenAhead = (receivedIndex: number): void => {
  const { positions, read } = takenAheadState;
  if (!read) return;
  for (const position of positions) if (position < receivedIndex) positions.delete(position);
  setApTakenAhead(positions.size);
};

export { passTakenAhead };
