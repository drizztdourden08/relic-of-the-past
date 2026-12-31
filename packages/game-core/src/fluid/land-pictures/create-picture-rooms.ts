/* @layer bridge-wasm @kind logic */
import { LIGHT_PIXEL, PIXEL } from '../places/places.constants';
import type { PictureRoom, PictureRooms } from './picture-rooms.type';

const newRoom = (size: number): PictureRoom =>
  ({ size, pixels: new Uint8Array(size * PIXEL), mask: new Uint8Array(size * LIGHT_PIXEL), entries: new Uint8Array(size * LIGHT_PIXEL) });

const createPictureRooms = (): PictureRooms => {
  const free: PictureRoom[] = [];
  return {
    take: (size) => {
      const at = free.findIndex((room) => room.size === size), [room] = at < 0 ? [] : free.splice(at, 1);
      return room ?? newRoom(size);
    },
    give: (room) => { free.push(room); },
  };
};

export { createPictureRooms };
