/* @layer bridge-wasm @kind logic */
import { volumeState } from './volume-state';

const routePack = (): void => {
  const { packInputNode, packGainNode, roughNode, isRoughWanted } = volumeState;
  if (!packInputNode || !packGainNode) return;
  packInputNode.disconnect();
  roughNode?.disconnect();
  if (!isRoughWanted || !roughNode) {
    packInputNode.connect(packGainNode);
    return;
  }
  packInputNode.connect(roughNode);
  roughNode.connect(packGainNode);
};

export { routePack };
