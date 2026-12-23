/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';

const screenNeighbours = (): ReadonlyMap<string, readonly string[]> => {
  const connections = all('connection');
  const screenOf = new Map(connections.map((connection) => [connection.id, connection.screenId] as const));
  const neighbours = new Map<string, string[]>();
  for (const { screenId, toConnectionId } of connections) {
    const next = screenOf.get(toConnectionId);
    if (next && next !== screenId) neighbours.set(screenId, [...(neighbours.get(screenId) ?? []), next]);
  }
  return neighbours;
};

export { screenNeighbours };
