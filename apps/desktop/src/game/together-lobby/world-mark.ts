/* @layer bridge-wasm @kind logic */
import { sha256Hex } from '@rotp/run-record';
import { getSessionState } from '../randomizer-client';
import { WORLD_OF_THE_GAME } from './together-lobby.constants';

const worldMark = (): string => {
  const { placement } = getSessionState();
  return placement === null ? WORLD_OF_THE_GAME : sha256Hex(JSON.stringify(Object.entries(placement.locations).sort(([one], [other]) => (one < other ? -1 : 1))));
};

export { worldMark };
