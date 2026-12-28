/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from './core-number-call';
import type { DevCore } from './dev-tools.type';

const OWN_SWORD = -1;

const hitDamage = (core: DevCore, slot: number, weapon: number = OWN_SWORD): number =>
  coreNumberCall(core, 'WasmDevHitDamage', slot, weapon);

export { hitDamage };
