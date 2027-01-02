/* @layer bridge-wasm @kind logic */
import { voidCall } from '../bridge/wasm-call';
import { hasCoreExport } from '../has-core-export';
import { numArgs } from '../num-args';
import { BUSH_WIND } from './wind-now.constants';
import type { WindAir } from './wind-now.type';

const told = { strength: -1 };

const tellBushes = ({ strength, wave }: WindAir): void => {
  const whole = Math.round(strength * (BUSH_WIND.always + BUSH_WIND.inGusts * wave));
  if (whole === told.strength || !hasCoreExport('WasmSetBushWind')) return;
  told.strength = whole;
  voidCall('WasmSetBushWind', numArgs(whole));
};

export { tellBushes };
