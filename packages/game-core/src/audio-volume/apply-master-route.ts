/* @layer bridge-wasm @kind logic */
import { volumeState } from './volume-state';

const applyMasterRoute = (): void => {
  const { gainNode, packGainNode, tap, keepLocal, connectedTap, isLocalConnected } = volumeState;
  if (!gainNode || !packGainNode) return;
  const { destination } = gainNode.context;
  const wantedTap = tap?.game.context === gainNode.context ? tap : null;
  const isLocalWanted = keepLocal || wantedTap === null;

  if (wantedTap !== connectedTap) {
    if (wantedTap) {
      gainNode.connect(wantedTap.game);
      packGainNode.connect(wantedTap.pack);
    }
    if (connectedTap) {
      gainNode.disconnect(connectedTap.game);
      packGainNode.disconnect(connectedTap.pack);
    }
    volumeState.connectedTap = wantedTap;
  }
  if (isLocalWanted === isLocalConnected) return;
  [gainNode, packGainNode].forEach((gain) => (isLocalWanted ? gain.connect(destination) : gain.disconnect(destination)));
  volumeState.isLocalConnected = isLocalWanted;
};

export { applyMasterRoute };
