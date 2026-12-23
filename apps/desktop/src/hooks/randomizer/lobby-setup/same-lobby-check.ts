/* @layer renderer-lib @kind logic */
import type { LobbyCheck } from '@drizztdourden08/brock-randomizer/renderer';

const sameLobbyCheck = (storedCopy: LobbyCheck | undefined, live: LobbyCheck): boolean =>
  storedCopy === live || JSON.stringify(storedCopy) === JSON.stringify(live);

export { sameLobbyCheck };
