/* @layer bridge-wasm @kind logic */
import { isRoundRunning } from '../prepared-round/is-round-running';
import { activeRace } from '../race/active-race';

const mayAutoSave = (): boolean => !isRoundRunning() && activeRace()?.allow.states !== false;

export { mayAutoSave };
