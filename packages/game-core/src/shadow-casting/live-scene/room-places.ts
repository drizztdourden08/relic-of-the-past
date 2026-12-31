/* @layer bridge-wasm @kind logic */
import { roomFireKeepers } from '../../real-fire';
import type { FireSpot } from '../../real-fire';
import { standingCasts } from '../core-frame';
import type { LightScene } from '../height-scene';
import type { LightFrame } from '../renderer';
import { AREA_PX, ROOM_GRID } from './live-scene.constants';
import type { LiveFrame, RoomState } from './live-scene.type';

const roomPlaces = ({ core, view, time }: LiveFrame, { before, scene, index, fires }: RoomState): LightFrame['places'] => {
  const placeOf = (room: number, lit: LightScene, spots: readonly FireSpot[]): LightFrame['places'][number] => {
    const home = [(room % ROOM_GRID) * AREA_PX, Math.floor(room / ROOM_GRID) * AREA_PX] as const;
    const corner = { left: view.left - home[0], top: view.top - home[1] };
    return { ...corner, home, casts: standingCasts(core.casts, { ...corner, isRoom: true, mask: core.mask }, lit), fires: roomFireKeepers.of(room, spots, time) };
  };
  return [...(before ? [placeOf(before.index, before.scene, before.fires)] : []), ...(scene ? [placeOf(index, scene, fires)] : [])];
};

export { roomPlaces };
