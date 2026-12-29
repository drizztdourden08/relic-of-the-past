/* @layer packages @kind logic */
import type { RoomPacket } from './room-race.type';

const nameIn = (players: unknown, slot: unknown): string | null => {
  if (!Array.isArray(players)) return null;
  const own = players.find((player: unknown) => typeof player === 'object' && player !== null && 'slot' in player && player.slot === slot) as { name?: unknown } | undefined;
  return typeof own?.name === 'string' ? own.name : null;
};

const roomSlotOf = ({ cmd, slot, players }: RoomPacket): string | null => (cmd === 'Connected' ? nameIn(players, slot) : null);

export { roomSlotOf };
