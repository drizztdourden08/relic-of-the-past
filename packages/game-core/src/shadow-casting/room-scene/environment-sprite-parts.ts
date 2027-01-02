/* @layer bridge-wasm @kind logic */
import { numberCall } from '../../bridge/wasm-call';

const environmentSpriteParts = (): number => {
  const parts = numberCall('WasmEnvironmentSpriteParts', -1);
  if (parts >= 0) return parts;
  return numberCall('WasmCorrectsSprites', 0) ? 15 : 0;
};

export { environmentSpriteParts };
