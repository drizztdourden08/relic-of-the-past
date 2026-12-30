/* @layer bridge-wasm @kind logic */
import type { DoorPlace } from './moved-exit.type';

const doorExitId = ({ entrance }: DoorPlace): string => `ent:${entrance}`;

export { doorExitId };
