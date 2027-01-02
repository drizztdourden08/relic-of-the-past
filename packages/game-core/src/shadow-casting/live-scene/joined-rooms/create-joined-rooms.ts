/* @layer bridge-wasm @kind logic */
import { standingCasts } from '../../core-frame';
import type { LightScene } from '../../height-scene';
import { windowInTime } from '../../joined-land';
import type { Rect } from '../../joined-land';
import type { JoinedRoom, ShadowRenderer } from '../../renderer';
import { bladeFrame } from '../blade-frame';
import { burnsHere } from '../burns-here';
import { emberLights } from '../ember-lights';
import { frameState } from '../frame-state';
import { FADE_PER_MS } from '../live-scene.constants';
import type { Arrival } from '../live-scene.type';
import { roomLook } from '../room-look';
import { slidWall } from '../slid-wall';
import { toward } from '../toward';
import { createPlainMerger } from './create-plain-merger';
import { followRooms } from './follow-rooms';
import { joinedRoomsScene } from './joined-rooms-scene';
import { ROOMS_PX } from './joined-rooms.constants';
import type { JoinedRooms, LitRoom, RoomKeeper, RoomsNow } from './joined-rooms.type';
import { lampsInWindow } from './lamps-in-window';
import { roomFiresNow } from './room-fires-now';
import { seenRooms } from './seen-rooms';

const createJoinedRooms = (renderer: ShadowRenderer, arrival: Arrival): JoinedRooms => {
  const keepers = new Map<number, RoomKeeper>(), now: RoomsNow = { rooms: [], window: null, wished: null, scene: null, mark: '', laid: [] }, mergePlain = createPlainMerger();

  const lay = (rooms: readonly LitRoom[], window: Rect): LightScene => {
    const scene = joinedRoomsScene(window, rooms), laid = rooms.flatMap(({ keeper }) => keeper.opened.scene ?? []);
    const mark = [scene.lamps.map(({ x, y, strength }) => `${String(x)} ${String(y)} ${strength.toFixed(3)}`).join(), scene.windows.map(({ x, y, share }) => `${String(x)} ${String(y)} ${share.toFixed(2)}`).join()].join('|');
    if (now.scene && window === now.window && mark === now.mark && laid.length === now.laid.length && laid.every((one, at) => one === now.laid[at])) return now.scene;
    if (window !== now.window || laid.some((one, at) => one !== now.laid[at])) for (const { keeper } of rooms) keeper.state.lampMark = 0;
    Object.assign(now, { window, scene, mark, laid });
    renderer.setJoined({ window, scene, isInside: true });
    return scene;
  };

  const leave = (): void => {
    if (now.scene) renderer.setJoined(null);
    Object.assign(now, { rooms: [], scene: null, mark: '', laid: [] });
  };

  return {
    leave,
    isReady: (index) => keepers.get(index)?.state.scene !== null && keepers.has(index),
    rest: () => {
      leave();
      keepers.clear();
    },
    follow: (frame, room, passed) => {
      now.rooms = followRooms(keepers, frame, seenRooms(room), arrival);
      for (const { keeper: { state } } of now.rooms) {
        state.lastTime = frame.time;
        state.flames = burnsHere(state) ? 1 : toward(state.flames, 0, passed * FADE_PER_MS);
      }
    },
    frame: (frame, { hour, mixed, strength }) => {
      const { core, view, time, flame } = frame, all = now.rooms.map((one) => ({ ...one, look: roomLook(frame, one.seen.room, { hour, flames: 1 }) })), [played] = all;
      if (!played?.keeper.state.scene) return null;
      const bright = Math.max(0.01, played.look.lamps), seen: Rect = { left: view.left, top: view.top, right: view.left + view.width, bottom: view.top + view.height };
      const window = windowInTime(now, seen, { reach: 'near', world: ROOMS_PX, isReady: (next) => renderer.prepareJoined({ window: next, isInside: true }) }), corner = { left: view.left - window.left, top: view.top - window.top };
      const lit = all.filter(({ keeper, seen: { isInWay } }) => keeper.state.scene !== null && !isInWay), scene = lay(lit.map(({ look, ...one }) => ({ ...one, lampShare: look.lamps / bright, daylight: look.daylight })), window);
      const plain = mergePlain(lit, core.mask, seen);
      const rooms = lit.map(({ look, ...one }): JoinedRoom => ({
        look: { ...look, plain: look.plain && plain, lamps: played.look.lamps, day: played.look.openDay, waterOver: view.waterOver, slide: one.seen.isPlayed ? slidWall(view, one.seen.room, one.keeper.state) : null, movedLamps: lampsInWindow(one, window) },
        rect: one.seen.part, lift: one.keeper.state.scene?.lift ?? 1,
      }));
      const embers = lit.flatMap(({ keeper }) => emberLights(keeper.state, frame));
      return {
        blade: bladeFrame(frame), picture: view.picture, view: { width: view.width, height: view.height }, drawnBox: view.drawnBox, mask: core.mask, mood: null, flame, time, strength, ...mixed, lights: [...mixed.lights, ...embers], ...frameState(core, hour),
        room: rooms[0]?.look, rooms, places: [{
          ...corner, home: [window.left, window.top], casts: standingCasts(core.casts, { ...corner, isRoom: true, mask: core.mask }, scene), fires: [],
          parts: lit.map((one) => ({ home: one.seen.home, fires: roomFiresNow(one, time) })),
        }],
      };
    },
  };
};

export { createJoinedRooms };
