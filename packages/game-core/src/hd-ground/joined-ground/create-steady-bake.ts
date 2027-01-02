/* @layer bridge-wasm @kind logic */
import { rectShared } from '../../shadow-casting/joined-land';
import type { GroundPasses } from '../ground-bake';
import { createJoinedBake } from './create-joined-bake';
import type { JoinedBake, ShownBakeNow, SteadyBake } from './create-joined-bake.type';
import type { JoinedGround } from './joined-ground.type';

const createSteadyBake = (gl: WebGL2RenderingContext, passes: GroundPasses): SteadyBake => {
  const now: { shown: JoinedBake; coming: JoinedBake; isTurning: boolean } = { shown: createJoinedBake(gl, passes), coming: createJoinedBake(gl, passes), isTurning: false };

  const turn = (joined: JoinedGround): ShownBakeNow | null => {
    const made = now.coming.follow(joined), old = now.shown.now();
    if (!made) return old && rectShared(old.window, joined.seen) ? old : null;
    now.shown.drop();
    Object.assign(now, { shown: now.coming, coming: now.shown, isTurning: false });
    return made;
  };

  return {
    follow: (joined) => {
      const isOutgrown = now.shown.isOutgrown(joined) && now.shown.now() !== null;
      if (now.isTurning && !isOutgrown) now.coming.drop();
      now.isTurning = isOutgrown;
      return isOutgrown ? turn(joined) : now.shown.follow(joined);
    },
    rest: (keepsFirst) => {
      now.shown.rest(keepsFirst);
      now.coming.rest(false);
    },
    dispose: () => {
      now.shown.dispose();
      now.coming.dispose();
    },
  };
};

export { createSteadyBake };
