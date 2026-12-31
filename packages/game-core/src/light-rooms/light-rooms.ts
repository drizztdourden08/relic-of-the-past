/* @layer bridge-wasm @kind store */
import type { LightRoom } from './light-rooms.type';

const lightRooms: { added: ReadonlyMap<number, LightRoom> } = { added: new Map() };

export { lightRooms };
