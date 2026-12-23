/* @layer bridge-wasm @kind logic */
import { all, screenForGameId } from '@rotp/game-data';
import type { ScreenRecord } from '@rotp/game-data';
import { devTeleport } from './dev-teleport';
import { PAGE_SHIFT } from './dev-tools.constants';
import type { DevCore } from './dev-tools.type';

const pageOf = (room: number): number => room >> PAGE_SHIFT;

const neighboursByScreen = (): Map<string, string[]> => {
  const connections = all('connection');
  const screenOf = new Map(connections.map((connection) => [connection.id, connection.screenId] as const));
  const neighbours = new Map<string, string[]>();
  for (const { screenId, toConnectionId } of connections) {
    const next = screenOf.get(toConnectionId);
    if (next && next !== screenId) neighbours.set(screenId, [...(neighbours.get(screenId) ?? []), next]);
  }
  return neighbours;
};

const entranceOfScreen = (core: DevCore, screen: ScreenRecord | undefined, page: number): number | null => {
  const room = screen?.gameId.roomIndex;
  if (room === undefined || pageOf(room) !== page) return null;
  const own = screen?.gameId.entranceId;
  if (own !== undefined && devTeleport.entranceRoom(core, own) === room) return own;
  const first = devTeleport.entranceForRoom(core, room);
  return first >= 0 ? first : null;
};

const pickEntrance = (core: DevCore, room: number, screenId: string | null): number | null => {
  const direct = devTeleport.entranceForRoom(core, room);
  if (direct >= 0) return direct;
  const start = screenId ?? screenForGameId({ kind: 'room', room })?.id;
  if (!start) return null;
  const screens = new Map<string, ScreenRecord>(all('screen').map((screen) => [screen.id, screen]));
  const neighbours = neighboursByScreen();
  const seen = new Set<string>([start]);
  const queue = [start];
  for (let at = queue.shift(); at !== undefined; at = queue.shift()) {
    const entrance = entranceOfScreen(core, screens.get(at), pageOf(room));
    if (entrance !== null) return entrance;
    for (const next of neighbours.get(at) ?? []) {
      if (!seen.has(next)) {
        seen.add(next);
        queue.push(next);
      }
    }
  }
  return null;
};

export { pickEntrance };
