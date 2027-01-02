/* @layer bridge-wasm @kind logic */
import { fluidNow } from '../../fluid/fluid-now';
import { nextLands } from '../../next-land';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { windowOver } from '../../shadow-casting/joined-land';

import type { ExitWaterCache } from './create-exit-water.type';

const createExitWater = (cache: ExitWaterCache) => {
  let area: number | null = null;
  return {
    takesExit: (next: number) => next === area && (fluidNow.parts & 1) !== 0,
    clear: () => { area = null; },
    warmExit: (core: CoreLightFrame) => {
      if ((fluidNow.parts & 1) === 0) return null;
      const [exit] = nextLands(core);
      if (!exit?.exitCenter) return null;
      if (area !== exit.area) {
        cache.rest();
        area = exit.area;
      }
      if (!cache.known(area)) cache.learn(area, exit.tiles());
      const [x, y] = exit.exitCenter, { width, height } = core.mask;
      const left = Math.round(x - width / 2), top = Math.round(y - height / 2);
      const window = windowOver({ left, top, right: left + width, bottom: top + height }, 'water', cache.window());
      return cache.over(window, area)?.ground ?? null;
    },
  };
};

export { createExitWater };
