/* @layer bridge-wasm @kind logic */
import { roundHolder } from '../prepared-round/round-holder';
import { activeRace } from '../race/active-race';

const mayAutoSave = (): boolean => roundHolder.before === null && activeRace()?.allow.states !== false;

export { mayAutoSave };
