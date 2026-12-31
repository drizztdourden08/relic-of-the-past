/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import { createFireKeeper, roomFires, withoutFire } from '../../real-fire';
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { CoreLightFrame, CoreRoom } from '../core-frame';
import type { LightMixer } from '../moving-lights';
import { roomSceneInSteps } from '../room-scene';
import type { RoomStep } from '../room-scene';
import { carriedShare } from './carried-share';
import { DUNGEON_MODULE, EMPTY_ROOM, FADE_PER_MS, LONGEST_STEP_MS, LOOK_EVERY_FRAMES, PAUSE_MODULE } from './live-scene.constants';
import type { LiveFrame, LiveRoom, RoomState, ShadowRenderer } from './live-scene.type';
import { roomFrame } from './room-frame';
import { roomSources } from './room-sources';
import { sameRoom } from './same-room';
import { toward } from './toward';

const isSettled = ({ mainModule, submodule }: CoreLightFrame): boolean => mainModule === PAUSE_MODULE || (mainModule === DUNGEON_MODULE && submodule === 0);

const createLiveRoom = (renderer: ShadowRenderer, mixer: LightMixer): LiveRoom => {
  const now: RoomState = { ...EMPTY_ROOM };
  const fires = createFireKeeper();

  const look = (room: CoreRoom, project: ShadowCastingProject): void => {
    now.sinceLook += 1;
    if (now.words && now.isDark === room.isDark && now.sinceLook < LOOK_EVERY_FRAMES) return;
    now.sinceLook = 0;
    const tiles = room.tiles();
    if (now.words && now.isDark === room.isDark && sameRoom(now.words, tiles.words)) return;
    now.words = tiles.words.slice();
    now.isDark = room.isDark;
    const sources = roomSources(project, room), clean = lightSwitches.realFire ? withoutFire(tiles) : tiles;
    fires.light(lightSwitches.realFire ? roomFires(tiles, sources) : [], !now.scene);
    now.added = sources.added;
    now.coming = roomSceneInSteps({ ...clean, words: now.words }, sources, now.base);
  };

  const goOn = (step: RoomStep): void => {
    const made = step();
    if (typeof made === 'function') {
      now.coming = made;
      return;
    }
    Object.assign(now, { ...made, coming: null, lampMark: 0 });
    renderer.setScenes([made.scene]);
  };

  const show = (frame: LiveFrame, room: CoreRoom, hour: number): boolean => {
    if (!now.scene) return false;
    renderer.render(roomFrame(frame, { room, hour, state: now, scene: now.scene, fires: fires.tick(frame.time), mixed: mixer.mix({ ...frame, night: carriedShare(frame.project.rooms, room.index, hour) }) }));
    return true;
  };

  const follow = ({ core, project }: LiveFrame, room: CoreRoom): void => {
    if (!isSettled(core)) return;
    if (now.index !== room.index) Object.assign(now, { ...EMPTY_ROOM, index: room.index, lastTime: now.lastTime });
    if (now.coming) goOn(now.coming);
    else look(room, project);
  };

  const ease = (isShown: boolean, time: number): void => {
    const step = Math.min(LONGEST_STEP_MS, time - now.lastTime) * FADE_PER_MS;
    now.lastTime = time;
    now.flames = toward(now.flames, (now.scene?.lamps.length ?? 0) > 0 ? 1 : 0, step);
    now.strength = toward(now.strength, isShown ? 1 : 0, step);
  };

  return {
    rest: () => { Object.assign(now, EMPTY_ROOM); },
    draw: (frame, room, hour) => {
      const { isFresh } = frame.core;
      follow(frame, room);
      ease(isFresh && now.scene !== null && now.index === room.index, frame.time);
      return isFresh && now.strength > 0 && show(frame, room, hour);
    },
  };
};

export { createLiveRoom };
