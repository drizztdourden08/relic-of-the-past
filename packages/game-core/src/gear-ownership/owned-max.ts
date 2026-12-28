/* @layer bridge-wasm @kind logic */
import { wasmHostGearOwned } from '../bridge/host-menu';
import { GEAR_KIND_ARG } from '../host-menu/host-menu.constants';
import type { GearTiers } from './gear-ownership.type';

const ownedMax = (): GearTiers => ({
  sword: wasmHostGearOwned(GEAR_KIND_ARG.sword),
  shield: wasmHostGearOwned(GEAR_KIND_ARG.shield),
  mail: wasmHostGearOwned(GEAR_KIND_ARG.mail),
  bow: wasmHostGearOwned(GEAR_KIND_ARG.bow),
  gloves: wasmHostGearOwned(GEAR_KIND_ARG.gloves),
  boomerang: wasmHostGearOwned(GEAR_KIND_ARG.boomerang),
});

export { ownedMax };
