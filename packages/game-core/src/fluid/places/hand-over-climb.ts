/* @layer bridge-wasm @kind logic */
import type { SecondCore } from '../second-core';
import type { TrueCore } from './places.type';

const handOverClimb = (core: TrueCore, second: SecondCore): void => {
  const size = core.call('WasmFluidClimbSize'), at = core.call('WasmFluidClimb');
  if (size > 0) second.bytes().set(core.bytes().subarray(at, at + size), at);
};

export { handOverClimb };
