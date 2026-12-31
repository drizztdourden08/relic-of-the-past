/* @layer renderer-app @kind logic */
import { itemsForRules } from './items-for-rules';
import type { WorldNumbers } from './mod-world.type';
import { placedNames } from './placed-names';
import { roomsOfMod } from './rooms-of-mod';

const numbersOfMod = (modId: string): WorldNumbers => ({ lines: placedNames.lines[modId] ?? {}, people: placedNames.people[modId] ?? {}, items: itemsForRules(placedNames.items[modId] ?? {}), rooms: roomsOfMod(modId) });

export { numbersOfMod };
