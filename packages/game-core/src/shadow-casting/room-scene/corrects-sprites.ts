/* @layer bridge-wasm @kind logic */
import { numberCall } from '../../bridge/wasm-call';

const environmentSpriteParts = (): number => {
  const parts = numberCall('WasmEnvironmentSpriteParts', -1);
  return parts >= 0 ? parts : numberCall('WasmCorrectsSprites', 0) ? 15 : 0;
};
const correctsSprites = (): boolean => (environmentSpriteParts() & 8) !== 0;

export { correctsSprites, environmentSpriteParts };
