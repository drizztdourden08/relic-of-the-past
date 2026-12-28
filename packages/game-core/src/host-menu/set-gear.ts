/* @layer bridge-wasm @kind logic */
import type { HeldLadderKind } from '@rotp/game-data';
import { wasmHostSetGear } from '../bridge/host-menu';
import { GEAR_KIND_ARG } from './host-menu.constants';

const setGear = (kind: HeldLadderKind, tier: number): void =>
  wasmHostSetGear(GEAR_KIND_ARG[kind], tier);

export { setGear };
