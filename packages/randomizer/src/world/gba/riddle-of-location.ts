/* @layer shared-game @kind logic */
import { RIDDLE_LOCATIONS } from './riddle-places.constants';

const riddleOfLocation = (key: string): number | undefined => {
  const at = RIDDLE_LOCATIONS.findIndex((location) => location === key);
  return at < 0 ? undefined : at + 1;
};

export { riddleOfLocation };
