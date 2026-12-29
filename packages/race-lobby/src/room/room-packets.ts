/* @layer packages @kind logic */
import type { RoomPacket } from './room-race.type';

const isPacket = (value: unknown): value is RoomPacket =>
  typeof value === 'object' && value !== null && 'cmd' in value && typeof value.cmd === 'string';

const roomPackets = (text: string): RoomPacket[] => {
  try {
    const parsed: unknown = JSON.parse(text);
    return Array.isArray(parsed) ? parsed.filter(isPacket) : [];
  } catch {
    return [];
  }
};

export { roomPackets };
