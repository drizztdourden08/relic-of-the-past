/* @layer bridge-wasm @kind logic */
import { numberCall, voidCall } from '../bridge/wasm-call';
import { hasCoreExport } from '../has-core-export';
import { numArgs } from '../num-args';
import { createGameTime } from './create-game-time';

const gameTime = createGameTime({
  read: () => (hasCoreExport('WasmGetGameTime') ? numberCall('WasmGetGameTime', 0) >>> 0 : null),
  write: (units) => { if (hasCoreExport('WasmSetGameTime')) voidCall('WasmSetGameTime', numArgs(units)); },
  seed: () => (hasCoreExport('WasmGetGameTimeSeed') ? numberCall('WasmGetGameTimeSeed', 0) >>> 0 : 0),
});

export { gameTime };
