/* @layer bridge-wasm @kind logic */
import { numberCall } from '../../bridge/wasm-call';

const correctsSprites = (): boolean => numberCall('WasmCorrectsSprites', 0) !== 0;

export { correctsSprites };
