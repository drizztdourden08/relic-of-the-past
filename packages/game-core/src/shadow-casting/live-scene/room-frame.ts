/* @layer bridge-wasm @kind logic */
import type { LightFrame } from '../renderer';
import { bladeFrame } from './blade-frame';
import { emberLights } from './ember-lights';
import { frameState } from './frame-state';
import type { LiveFrame, RoomParts } from './live-scene.type';
import { movedLamps } from './moved-lamps';
import { roomLook } from './room-look';
import { roomPlaces } from './room-places';

const roomFrame = (frame: LiveFrame, { room, hour, state, mixed }: RoomParts): LightFrame => {
  const { core, view, flame, time } = frame;
  return {
    blade: bladeFrame(frame), picture: view.picture, view: { width: view.width, height: view.height }, drawnBox: view.drawnBox, mask: core.mask, mood: null,
    room: { ...roomLook(frame, room, { hour, flames: state.flames }), waterOver: view.waterOver, movedLamps: state.scene ? movedLamps(state, room) : [] }, flame, time, strength: state.strength,
    places: roomPlaces(frame, state), ...mixed, lights: [...mixed.lights, ...emberLights(state, frame)], ...frameState(core, hour),
  };
};

export { roomFrame };
