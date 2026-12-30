/* @layer bridge-wasm @kind logic */
import type { CoreRoom } from '../core-frame';
import type { LightMixer } from '../moving-lights';
import { carriedShare } from './carried-share';
import { EMPTY_ROOM, FADE_PER_MS, LONGEST_STEP_MS } from './live-scene.constants';
import type { Arrival, LiveFrame, LiveRoom, RoomState, ShadowRenderer } from './live-scene.type';
import { roomBuilder } from './room-builder';
import { roomFrame } from './room-frame';
import { toward } from './toward';

const createLiveRoom = (renderer: ShadowRenderer, { mixer, arrival }: { mixer: LightMixer; arrival: Arrival }): LiveRoom => {
  const now: RoomState = { ...EMPTY_ROOM };

  const follow = roomBuilder(now, renderer, arrival);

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
      const night = carriedShare(frame.project.rooms, room.index, hour);
      renderer.render(roomFrame(frame, { room, hour, state: now, mixed: mixer.mix({ ...frame, night }) }));
      return true;
    },
  };
};

export { createLiveRoom };
