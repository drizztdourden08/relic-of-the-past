/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { CoreRoom } from '../core-frame';
import type { LightMixer } from '../moving-lights';
import { roomSceneInSteps } from '../room-scene';
import type { RoomStep } from '../room-scene';
import { inAHurry } from './in-a-hurry';
import { EMPTY_ROOM, FADE_PER_MS, LONGEST_STEP_MS, LOOK_EVERY_FRAMES } from './live-scene.constants';
import type { Arrival, LiveFrame, LiveRoom, RoomState, ShadowRenderer } from './live-scene.type';
import { movedOn } from './moved-on';
import { roomFrame } from './room-frame';
import { roomScenes } from './room-scenes';
import { roomSources } from './room-sources';
import { sameRoom } from './same-room';
import { tilesReady } from './tiles-ready';
import { toward } from './toward';

const createLiveRoom = (renderer: ShadowRenderer, { mixer, arrival }: { mixer: LightMixer; arrival: Arrival }): LiveRoom => {
  const now: RoomState = { ...EMPTY_ROOM };

  const build = (room: CoreRoom, project: ShadowCastingProject): void => {
    const tiles = room.tiles(), sources = roomSources(project, room);
    now.words = tiles.words.slice();
    now.colors = tiles.cgram.slice();
    now.isDark = room.isDark;
    now.added = sources.added;
    now.coming = roomSceneInSteps({ ...tiles, words: now.words }, sources, now.base);
  };

  const look = ({ core, project }: LiveFrame, room: CoreRoom): void => {
    if (!tilesReady(now, core, room)) return;
    const isNew = !now.words || now.isDark !== room.isDark;
    now.sinceLook += 1;
    if (!isNew && now.sinceLook < LOOK_EVERY_FRAMES) return;
    now.sinceLook = 0;
    if (isNew || !now.words || !sameRoom(now.words, room.tiles().words)) build(room, project);
  };

  const goOn = (step: RoomStep): void => {
    const made = step();
    if (typeof made === 'function') {
      now.coming = made;
      return;
    }
    Object.assign(now, { ...made, coming: null, lampMark: 0 });
    renderer.setScenes(roomScenes(now));
  };

  const follow = (frame: LiveFrame, room: CoreRoom): void => {
    if (now.index !== room.index) movedOn(now, room.index, arrival);
    if (!now.coming) look(frame, room);
    inAHurry(arrival.isComing() || now.before !== null, () => {
      if (now.coming) goOn(now.coming);
      return now.coming !== null;
    });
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
      const { core, time, view } = frame;
      follow(frame, room);
      const step = arrival.step(core, now.scene !== null, time);
      if (step === 'covers') {
        renderer.cover(view, core.mask);
        return true;
      }
      const isReady = core.isFresh && (now.scene ?? now.before) !== null;
      ease(isReady, time);
      if (step === 'opens') now.strength = 1;
      if (!isReady || now.strength === 0) return false;
      renderer.render(roomFrame(frame, { room, hour, state: now, mixed: mixer.mix(frame) }));
      return true;
    },
  };
};

export { createLiveRoom };
