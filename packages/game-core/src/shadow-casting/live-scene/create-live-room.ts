/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import { standingCasts } from '../core-frame';
import type { CoreLightFrame, CoreRoom } from '../core-frame';
import type { LightMixer, MixedLights } from '../moving-lights';
import { hasFlame, roomSceneInSteps } from '../room-scene';
import type { RoomStep } from '../room-scene';
import { frameState } from './frame-state';
import {
  AREA_PX, DUNGEON_MODULE, EMPTY_ROOM, FADE_PER_MS, LONGEST_STEP_MS, LOOK_EVERY_FRAMES, PAUSE_MODULE, ROOM_GRID,
} from './live-scene.constants';
import type { LiveFrame, LiveRoom, RoomState, ShadowRenderer } from './live-scene.type';
import { sameRoom } from './same-room';
import { toward } from './toward';

const isSettled = ({ mainModule, submodule }: CoreLightFrame): boolean => mainModule === PAUSE_MODULE || (mainModule === DUNGEON_MODULE && submodule === 0);

const isKnown = (now: RoomState, room: CoreRoom): now is RoomState & { words: Uint16Array } => now.words !== null && now.isDark === room.isDark;

const needsScene = ({ isCarried, words }: RoomState, { isDark }: CoreRoom): boolean => isCarried || isDark || (words !== null && hasFlame(words));

const createLiveRoom = (renderer: ShadowRenderer, mixer: LightMixer): LiveRoom => {
  const now: RoomState = { ...EMPTY_ROOM };

  const look = (room: CoreRoom, { lights }: ShadowCastingProject, isCarried: boolean): void => {
    now.sinceLook += 1;
    if (isCarried && !now.isCarried && !now.scene) now.words = null;
    now.isCarried ||= isCarried;
    if (isKnown(now, room) && now.sinceLook < LOOK_EVERY_FRAMES) return;
    now.sinceLook = 0;
    const tiles = room.tiles();
    if (isKnown(now, room) && sameRoom(now.words, tiles.words)) return;
    const words = tiles.words.slice();
    Object.assign(now, { words, isDark: room.isDark });
    if (needsScene(now, room)) now.coming = roomSceneInSteps({ ...tiles, words }, lights, now.base);
    else Object.assign(now, { scene: null, coming: null });
  };

  const goOn = (step: RoomStep): void => {
    const made = step();
    if (typeof made === 'function') {
      now.coming = made;
      return;
    }
    Object.assign(now, { ...made, coming: null });
    renderer.setScenes([made.scene]);
  };

  const show = (frame: LiveFrame, room: CoreRoom, mixed: MixedLights, hour: number): boolean => {
    const { core, view, time } = frame;
    const { scene, index } = now;
    if (!scene) return false;
    const hasFlames = scene.lamps.length > 0;
    if (!room.original && !hasFlames && mixed.lights.length + mixed.glows.length === 0) return false;
    const home = [(index % ROOM_GRID) * AREA_PX, Math.floor(index / ROOM_GRID) * AREA_PX] as const;
    const corner = { left: view.left - home[0], top: view.top - home[1] };
    renderer.render({
      picture: view.picture, view: { width: view.width, height: view.height }, drawnBox: view.drawnBox,
      mask: core.mask, mood: null, room: { ambient: 1 - room.darkness, plain: room.original, hasFlames }, ...mixed, ...frameState(core, hour), time, strength: now.strength,
      places: [{ ...corner, home, casts: standingCasts(core.casts, corner, scene) }],
    });
    return true;
  };

  return {
    rest: () => { Object.assign(now, EMPTY_ROOM); },
    draw: (frame, room, hour) => {
      const { core, time } = frame;
      const mixed = mixer.mix(frame), isCarried = mixed.lights.length + mixed.glows.length > 0;
      if (isSettled(core)) {
        if (now.index !== room.index) Object.assign(now, { ...EMPTY_ROOM, index: room.index, lastTime: now.lastTime });
        if (now.coming) goOn(now.coming);
        else look(room, frame.project, isCarried);
      }
      const step = Math.min(LONGEST_STEP_MS, time - now.lastTime) * FADE_PER_MS;
      now.lastTime = time;
      now.strength = toward(now.strength, core.isFresh && now.scene && now.index === room.index ? 1 : 0, step);
      return core.isFresh && now.strength > 0 && show(frame, room, mixed, hour);
    },
  };
};

export { createLiveRoom };
