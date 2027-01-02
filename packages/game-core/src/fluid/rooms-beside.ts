/* @layer bridge-wasm @kind logic */
import { fluidNow } from './fluid-now';
import type { RoomBeside } from './room-beside.type';

const roomsBeside = (): readonly RoomBeside[] => fluidNow.rooms;

export { roomsBeside };
