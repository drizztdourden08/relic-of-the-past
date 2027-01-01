/* @layer bridge-wasm @kind logic */
import type { CoreRoom } from '../core-frame';
import type { LightMixer } from '../moving-lights';
import { keepScenes } from './keep-scenes';
import { roomScenes } from './room-scenes';
import { openScene } from './joined-rooms/open-scene';
import type { RoomKeeper } from './joined-rooms/joined-rooms.type';
import { burnsHere } from './burns-here';
import { createJoinedRooms, joinsRooms } from './joined-rooms';
import { carriedShare } from './carried-share';
import { EMPTY_ROOM, FADE_PER_MS, LONGEST_STEP_MS } from './live-scene.constants';
import type { Arrival, LiveFrame, LiveRoom, RoomState, ShadowRenderer } from './live-scene.type';
import { roomBuilder } from './room-builder';
import { roomFrame } from './room-frame';
import { toward } from './toward';

const createLiveRoom = (renderer: ShadowRenderer, { mixer, arrival }: { mixer: LightMixer; arrival: Arrival }): LiveRoom => {
  const now: RoomState = { ...EMPTY_ROOM }, rooms = createJoinedRooms(renderer, arrival), shown = { strength: 0, lastTime: 0 };

  const follow = roomBuilder(now, arrival), showScenes = keepScenes(renderer);
  const opened: RoomKeeper['opened'] = { from: null, scene: null, mark: '' };

  const ease = (isShown: boolean, time: number): void => {
    const step = Math.min(LONGEST_STEP_MS, time - now.lastTime) * FADE_PER_MS;
    now.lastTime = time;
    now.flames = burnsHere(now) ? 1 : toward(now.flames, 0, step);
    now.strength = toward(now.strength, isShown ? 1 : 0, step);
  };

  const drawJoined = (frame: LiveFrame, room: CoreRoom, hour: number): boolean => {
    const { core, time, view } = frame, passed = Math.min(LONGEST_STEP_MS, time - shown.lastTime);
    rooms.follow(frame, room, passed);
    const step = arrival.step(core, rooms.isReady(room.index), time);
    if (step === 'covers') {
      renderer.cover(view, core.mask);
      return true;
    }
    const isReady = core.isFresh && rooms.isReady(room.index);
    shown.lastTime = time;
    shown.strength = step === 'opens' ? 1 : toward(shown.strength, isReady ? 1 : 0, passed * FADE_PER_MS);
    if (!isReady || shown.strength === 0) return false;
    const night = carriedShare(frame.project.rooms, room.index, hour), lit = rooms.frame(frame, { hour, mixed: mixer.mix({ ...frame, night }), strength: shown.strength });
    if (lit) renderer.render(lit);
    return lit !== null;
  };

  return {
    rest: () => {
      Object.assign(now, EMPTY_ROOM);
      rooms.rest();
      shown.strength = 0;
    },
    leave: rooms.leave,
    draw: (frame, room, hour) => {
      if (joinsRooms()) return drawJoined(frame, room, hour);
      rooms.leave();
      const { core, time, view } = frame;
      follow(frame, room);
      const scene = openScene(room, now.scene, opened);
      showScenes(roomScenes({ before: now.before, scene }));
      const step = arrival.step(core, now.scene !== null, time);
      if (step === 'covers') {
        renderer.cover(view, core.mask);
        return true;
      }
      const isReady = core.isFresh && (now.scene ?? now.before) !== null;
      ease(isReady, time);
      if (step === 'opens') now.strength = 1;
      if (!isReady || now.strength === 0) return false;
      const night = carriedShare(frame.project.rooms, room.index, hour);
      renderer.render(roomFrame(frame, { room, hour, state: { ...now, scene }, mixed: mixer.mix({ ...frame, night }) }));
      return true;
    },
  };
};

export { createLiveRoom };
