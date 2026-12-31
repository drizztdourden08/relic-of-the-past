/* @layer bridge-wasm @kind logic */
import { isIris } from '../../../shadow-casting/live-scene/is-iris';
import { ROOM_PIXELS } from '../hole-mask';
import { holeMoodOf } from '../hole-moods';
import { createRoomKeeper } from './create-room-keeper';
import { hasHoleInView } from './has-hole-in-view';
import { keepsGameBlack } from './keeps-game-black';
import { PICTURES_TO_SHOW, ROOM_GRID, STEP_MS } from './live-holes.constants';
import type { LiveHoles } from './live-holes.type';
import { wallLight } from './wall-light';

const createLiveHoles = (): LiveHoles => {
  const keeper = createRoomKeeper();
  return {
    follow: (look) => {
      const { core, colors: { brightness, palette }, left, top, time, drawnBox, quarters, below } = look;
      const { isFresh, mask, room } = core;
      if (!room || !isFresh || isIris(core) || keepsGameBlack(room)) return null;
      const known = keeper.roomNow(room), { holes, index } = known;
      const corner = [left - (index % ROOM_GRID) * ROOM_PIXELS, top - Math.floor(index / ROOM_GRID) * ROOM_PIXELS] as const;
      known.pictures = Math.min(PICTURES_TO_SHOW, known.pictures + 1);
      if (!holes || !hasHoleInView(holes, { left: corner[0], top: corner[1], width: mask.width, height: mask.height })) return null;
      const light = wallLight(holes, palette);
      known.brightest = Math.max(known.brightest, light);
      const share = known.brightest > 0 ? light / known.brightest : 0;
      return { room: holes, mood: holeMoodOf(index), mask, palette, corner, drawnBox, quarters, camera: [left, top], bright: share * brightness, shown: known.pictures / PICTURES_TO_SHOW, step: Math.floor(time / STEP_MS), below };
    },
    hide: keeper.hide,
    rest: keeper.clear,
  };
};

export { createLiveHoles };
