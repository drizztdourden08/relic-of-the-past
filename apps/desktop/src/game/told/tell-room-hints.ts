/* @layer bridge-wasm @kind logic */
import { roomHintsState } from './room-hints-state';
import { tellLine } from './tell-line';

const tellRoomHints = (): void => {
  const { places } = roomHintsState;
  if (places.length > 0) tellLine({ locations: places, as: 'name' });
};

export { tellRoomHints };
