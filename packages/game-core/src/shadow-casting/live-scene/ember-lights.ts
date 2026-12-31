/* @layer bridge-wasm @kind logic */
import type { FrameLight } from '../renderer';
import { colorOf } from '../renderer/color-of';
import { AREA_PX, EMBER_MS, ROOM_GRID } from './live-scene.constants';
import type { LiveFrame, RoomState } from './live-scene.type';

const emberLights = ({ embers, index }: RoomState, { view, time }: LiveFrame): FrameLight[] => {
  const left = view.left - (index % ROOM_GRID) * AREA_PX, top = view.top - Math.floor(index / ROOM_GRID) * AREA_PX;
  return embers.flatMap(({ lamp: { x, y, height, radius, strength, color }, since }): FrameLight[] => {
    const share = 1 - (time - since) / EMBER_MS;
    if (share <= 0) return [];
    return [{
      id: `ember-${String(x)}-${String(y)}`, x: x - left, y: y - top, height, reach: radius, color: colorOf(color, strength * share), way: [0, 0], lean: 0,
      castsShadows: true, carrier: 0, isItself: false, isPlain: false,
    }];
  });
};

export { emberLights };
