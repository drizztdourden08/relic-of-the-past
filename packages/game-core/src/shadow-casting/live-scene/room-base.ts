/* @layer bridge-wasm @kind logic */
import type { RoomBase, RoomSettings } from '../../shadow-casting-types';
import { NO_ROOM_BASE } from './live-scene.constants';

const roomBase = ({ places, rooms }: RoomSettings, place: string | undefined, room: number): RoomBase => ({ ...NO_ROOM_BASE, ...places[place ?? ''], ...rooms[room] });

export { roomBase };
