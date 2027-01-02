/* @layer bridge-wasm @kind logic */
import type { LightFrame } from '../renderer';
import { bladeFrame } from './blade-frame';
import { emberLights } from './ember-lights';
import { frameState } from './frame-state';
import { groundShare } from './ground-share';
import type { LiveFrame, RoomParts } from './live-scene.type';
import { movedLamps } from './moved-lamps';
import { roomLook } from './room-look';
import { roomPlaces } from './room-places';
import { slidWall } from './slid-wall';

const roomFrame = (frame: LiveFrame, { room, hour, state, mixed }: RoomParts): LightFrame => {
  const { core, view, flame, time } = frame, { dim, ...rest } = frameState(core, hour);
  return {
    blade: bladeFrame(frame), picture: view.picture, view: { width: view.width, height: view.height }, drawnBox: view.drawnBox, mask: core.mask, mood: null,
    room: { ...roomLook(frame, room, { hour, flames: state.flames }), waterOver: view.waterOver, slide: slidWall(view, room, state), movedLamps: state.scene ? movedLamps(state, room) : [] }, flame, time, strength: state.strength,
    places: roomPlaces(frame, state), ...mixed, lights: [...mixed.lights, ...emberLights(state, frame)], ...rest, dim: { ...dim, bright: dim.bright * groundShare(state.colors, room.colors) },
  };
};

export { roomFrame };
