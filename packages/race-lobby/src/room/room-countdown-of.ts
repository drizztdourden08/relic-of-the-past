/* @layer packages @kind logic */
import type { RoomPacket } from './room-race.type';
import { COUNTDOWN_LINE } from './room.constants';

const lineOf = (data: unknown): string =>
  (Array.isArray(data) ? data.map((part: unknown) => (typeof part === 'object' && part !== null && 'text' in part ? String(part.text) : '')).join('') : '');

const roomCountdownOf = ({ cmd, type, data }: RoomPacket): number | null => {
  if (cmd !== 'PrintJSON' || type !== 'Countdown') return null;
  const [, seconds] = COUNTDOWN_LINE.exec(lineOf(data)) ?? [];
  return seconds === undefined ? null : Number(seconds);
};

export { roomCountdownOf };
