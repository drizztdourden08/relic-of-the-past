/* @layer bridge-wasm @kind logic */
import { getSessionState } from '../randomizer-client';

const gameOfPlayer = (name: string): string | undefined => {
  const { session } = getSessionState();
  if (session === null || !('client' in session)) return undefined;
  const game = session.client.status().players.find((player) => player.name === name)?.game;
  return game === '' ? undefined : game;
};

export { gameOfPlayer };
