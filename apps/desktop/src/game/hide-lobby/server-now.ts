/* @layer bridge-wasm @kind logic */
import type { LobbySession } from '../play-lobby';

const serverNow = ({ state: { clock } }: LobbySession): number => Date.now() + (clock?.offset ?? 0);

export { serverNow };
