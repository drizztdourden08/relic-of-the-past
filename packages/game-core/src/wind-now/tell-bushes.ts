/* @layer bridge-wasm @kind logic */
import { voidCall } from '../bridge/wasm-call';
import { hasCoreExport } from '../has-core-export';
import { numArgs } from '../num-args';

const told = { strength: -1 };

const tellBushes = (strength: number): void => {
  const whole = Math.round(strength);
  if (whole === told.strength || !hasCoreExport('WasmSetBushWind')) return;
  told.strength = whole;
  voidCall('WasmSetBushWind', numArgs(whole));
};

export { tellBushes };
