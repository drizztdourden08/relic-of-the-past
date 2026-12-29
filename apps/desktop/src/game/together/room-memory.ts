/* @layer bridge-wasm @kind logic */
import type { RoomMemory } from '@rotp/play-together';
import { MEMORY_KEY } from './room-memory.constants';

const roomMemory: RoomMemory = {
  read: (room) => {
    const [kept, block] = localStorage.getItem(MEMORY_KEY)?.split(' ') ?? [];
    if (kept !== encodeURIComponent(room) || block === undefined) return null;
    return Uint8Array.from(atob(block), (letter) => letter.charCodeAt(0));
  },
  write: (room, block) => {
    try {
      localStorage.setItem(MEMORY_KEY, `${encodeURIComponent(room)} ${btoa(String.fromCharCode(...block))}`);
    } catch {
      localStorage.removeItem(MEMORY_KEY);
    }
  },
};

export { roomMemory };
