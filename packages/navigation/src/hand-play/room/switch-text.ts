/* @layer bridge-wasm @kind logic */
import type { FloorSwitch } from './room.type';
import { NO_SWITCH } from './room-tags.constants';

const placeOf = ({ position, under }: FloorSwitch): string => `${position.x},${position.y}${under ? ` under the ${under}` : ''}`;

const switchText = (switches: readonly FloorSwitch[]): string =>
  (switches.length === 0 ? NO_SWITCH : `the floor switch at ${switches.map(placeOf).join(' or ')}`);

export { switchText };
