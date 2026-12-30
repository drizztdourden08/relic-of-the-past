/* @layer bridge-wasm @kind logic */
import { standingCasts } from '../core-frame';
import type { LightFrame } from '../renderer';
import { bladeFrame } from './blade-frame';
import { frameState } from './frame-state';
import { AREA_PX, ROOM_GRID } from './live-scene.constants';
import type { LiveFrame, RoomParts } from './live-scene.type';
import { movedLamps } from './moved-lamps';
import { roomLook } from './room-look';

const roomFrame = (frame: LiveFrame, { room, hour, state, scene, mixed }: RoomParts): LightFrame => {
  const { core, view, time } = frame;
  const home = [(state.index % ROOM_GRID) * AREA_PX, Math.floor(state.index / ROOM_GRID) * AREA_PX] as const;
  const corner = { left: view.left - home[0], top: view.top - home[1] };
  return {
    blade: bladeFrame(frame), picture: view.picture, view: { width: view.width, height: view.height }, drawnBox: view.drawnBox, mask: core.mask, mood: null,
    room: { ...roomLook(frame, room, { hour, flames: state.flames }), waterOver: view.waterOver, movedLamps: movedLamps(state, room) }, time, strength: state.strength,
    places: [{ ...corner, home, casts: standingCasts(core.casts, { ...corner, isRoom: true, mask: core.mask }, scene) }], ...mixed, ...frameState(core, hour),
  };
};

export { roomFrame };
