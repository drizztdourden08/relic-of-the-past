/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from './core-number-call';
import { OWN_SWORD } from './dev-tools.constants';
import type { DevCore } from './dev-tools.type';

const hitDamage = (core: DevCore, slot: number, weapon: number = OWN_SWORD): number =>
  coreNumberCall(core, 'WasmDevHitDamage', slot, weapon);

export { hitDamage };
