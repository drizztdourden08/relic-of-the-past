/* @layer packages @kind logic */
import type { RacePlace } from '../places/race-places.type';
import type { RoomPlayer } from './room-race.type';
import { GOAL_STATUS } from './room.constants';

const isDone = ({ status }: RoomPlayer): boolean => status.toLowerCase() === GOAL_STATUS;

const roomPlacesOf = (players: readonly RoomPlayer[], me: string): RacePlace[] => {
  const ranked = [...players].sort((left, right) => Number(isDone(right)) - Number(isDone(left)) || (right.checked ?? 0) - (left.checked ?? 0));
  return ranked.map((player) => ({
    member: String(player.slot),
    name: player.name,
    isHost: false,
    isMe: player.name === me,
    state: isDone(player) ? 'finished' : 'running',
    place: 1 + ranked.filter((other) => (isDone(other) && !isDone(player)) || (isDone(other) === isDone(player) && (other.checked ?? 0) > (player.checked ?? 0))).length,
    timeMs: null,
    done: player.checked,
    total: player.total,
  }));
};

export { roomPlacesOf };
