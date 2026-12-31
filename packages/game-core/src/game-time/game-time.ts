/* @layer bridge-wasm @kind logic */
import { wasmGetProgressIndicator } from '../bridge/progress';
import { numberCall, voidCall } from '../bridge/wasm-call';
import { hasCoreExport } from '../has-core-export';
import { numArgs } from '../num-args';
import { DRY_STAGE } from '../shadow-casting/live-scene/live-scene.constants';
import { createGameTime } from './create-game-time';

const gameTime = createGameTime({
  read: () => (hasCoreExport('WasmGetGameTime') ? numberCall('WasmGetGameTime', 0) >>> 0 : null),
  write: (units) => { if (hasCoreExport('WasmSetGameTime')) voidCall('WasmSetGameTime', numArgs(units)); },
  isWaiting: () => (wasmGetProgressIndicator()?.tier ?? DRY_STAGE) < DRY_STAGE,
  seed: () => (hasCoreExport('WasmGetGameTimeSeed') ? numberCall('WasmGetGameTimeSeed', 0) >>> 0 : 0),
});

export { gameTime };
