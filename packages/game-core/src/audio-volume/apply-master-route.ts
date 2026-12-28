/* @layer bridge-wasm @kind logic */
import { volumeState } from './volume-state';

const applyMasterRoute = (): void => {
  const { gainNode, tap, keepLocal, connectedTap, isLocalConnected } = volumeState;
  if (!gainNode) return;
  const wantedTap = tap?.context === gainNode.context ? tap : null;
  const isLocalWanted = keepLocal || wantedTap === null;

  if (wantedTap !== connectedTap) {
    if (wantedTap) gainNode.connect(wantedTap);
    if (connectedTap) gainNode.disconnect(connectedTap);
    volumeState.connectedTap = wantedTap;
  }
  if (isLocalWanted === isLocalConnected) return;
  if (isLocalWanted) gainNode.connect(gainNode.context.destination);
  else gainNode.disconnect(gainNode.context.destination);
  volumeState.isLocalConnected = isLocalWanted;
};

export { applyMasterRoute };
