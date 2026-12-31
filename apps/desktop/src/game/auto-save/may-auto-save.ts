/* @layer bridge-wasm @kind logic */
import { isRoundRunning } from '../prepared-round/is-round-running';
import { activeRace } from '../race/active-race';
import { isSeedMissing } from '../room-seed/is-seed-missing';

const mayAutoSave = (): boolean => !isRoundRunning() && !isSeedMissing() && activeRace()?.allow.states !== false;

export { mayAutoSave };
