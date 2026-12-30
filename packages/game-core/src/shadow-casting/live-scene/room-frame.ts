/* @layer bridge-wasm @kind logic */
import { standingCasts } from '../core-frame';
import type { LightFrame } from '../renderer';
import { frameState } from './frame-state';
import { AREA_PX, ROOM_GRID } from './live-scene.constants';
import type { LiveFrame, RoomParts } from './live-scene.type';

const roomFrame = ({ core, view, time }: LiveFrame, { room, hour, state, scene, mixed }: RoomParts): LightFrame => {
  const home = [(state.index % ROOM_GRID) * AREA_PX, Math.floor(state.index / ROOM_GRID) * AREA_PX] as const;
  const corner = { left: view.left - home[0], top: view.top - home[1] };
  return {
    picture: view.picture, view: { width: view.width, height: view.height }, drawnBox: view.drawnBox, mask: core.mask, mood: null,
    room: { ambient: 1 - room.darkness, flames: state.flames, plain: room.original, waterOver: view.waterOver }, time, strength: state.strength,
    places: [{ ...corner, home, casts: standingCasts(core.casts, corner, scene) }], ...mixed, ...frameState(core, hour),
  };
};

export { roomFrame };
