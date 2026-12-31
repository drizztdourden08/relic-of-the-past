/* @layer bridge-wasm @kind logic */
import { NO_FIRES, roomFireKeepers } from '../../real-fire';
import { standingCasts } from '../core-frame';
import type { LightScene } from '../height-scene';
import type { LightFrame } from '../renderer';
import { AREA_PX, ROOM_GRID } from './live-scene.constants';
import type { LiveFrame, RoomState } from './live-scene.type';

const roomPlaces = ({ core, view, time }: LiveFrame, { before, scene, index }: RoomState): LightFrame['places'] => {
  const placeOf = (room: number, lit: LightScene): LightFrame['places'][number] => {
    const home = [(room % ROOM_GRID) * AREA_PX, Math.floor(room / ROOM_GRID) * AREA_PX] as const;
    const corner = { left: view.left - home[0], top: view.top - home[1] };
    return { ...corner, home, casts: standingCasts(core.casts, { ...corner, isRoom: true, mask: core.mask }, lit), fires: roomFireKeepers.of(room, lit.fires ?? NO_FIRES, time) };
  };
  return [...(before ? [placeOf(before.index, before.scene)] : []), ...(scene ? [placeOf(index, scene)] : [])];
};

export { roomPlaces };
