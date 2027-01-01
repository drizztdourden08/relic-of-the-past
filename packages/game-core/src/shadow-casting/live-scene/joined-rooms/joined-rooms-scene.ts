/* @layer bridge-wasm @kind logic */
import type { LightScene, SceneWindow } from '../../height-scene';
import { joinedScene, nearestLamps } from '../../joined-land';
import type { Rect } from '../../joined-land';
import type { LitRoom } from './joined-rooms.type';
import { movedWindow } from './moved-window';
import { openScene } from './open-scene';
import { roomLampsNow } from './room-lamps-now';

const shareOf = (share: number): number => Math.round(share * 8) / 8;

const windowsOf = ({ seen: { home, shareAt }, keeper: { state }, daylight }: LitRoom, window: Rect): SceneWindow[] =>
  (state.scene?.windows ?? []).filter(({ x, y }) => shareAt(x, y) > 0).map((one) => movedWindow(one, [home[0] - window.left, home[1] - window.top], daylight * shareOf(shareAt(one.x, one.y))));

const joinedRoomsScene = (window: Rect, rooms: readonly LitRoom[]): LightScene => {
  const pieces = rooms.flatMap((one) => {
    const { room, home } = one.seen, own = openScene(room, one.keeper.state.scene, one.keeper.opened);
    return own ? [{ area: room.index, home, scene: own }] : [];
  }), scene = joinedScene(window, pieces);
  return {
    ...scene, lamps: nearestLamps(rooms.flatMap((room) => roomLampsNow(room, window, room.lampShare)), scene), windows: rooms.flatMap((room) => windowsOf(room, window)),
    land: null, tint: null, glass: pieces.some((piece) => piece.scene.glass) ? new Uint8Array(0) : null, added: pieces.some((piece) => piece.scene.added) ? new Uint8Array(0) : null,
  };
};

export { joinedRoomsScene };
