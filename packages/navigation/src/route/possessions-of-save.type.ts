/* @layer bridge-wasm @kind types */
import type { Possessions } from './route.type';

type PossessionsOfSave = Pick<Possessions, 'areaBits' | 'openDoors' | 'keys' | 'bigKeys' | 'stage' | 'rupees' | 'hasFollower'>;

export type { PossessionsOfSave };
