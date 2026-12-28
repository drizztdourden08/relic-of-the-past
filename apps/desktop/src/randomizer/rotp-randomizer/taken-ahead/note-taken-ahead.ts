/* @layer renderer-app @kind logic */
import { getApReceivedIndex, setApTakenAhead } from '@rotp/randomizer';
import { takenAheadState } from './taken-ahead-state';

const noteTakenAhead = (position: number): void => {
  const { positions, read } = takenAheadState;
  if (!read || position <= (getApReceivedIndex() ?? position)) return;
  positions.add(position);
  setApTakenAhead(positions.size);
};

export { noteTakenAhead };
