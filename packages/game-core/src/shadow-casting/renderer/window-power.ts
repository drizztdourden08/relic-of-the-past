/* @layer bridge-wasm @kind logic */
import { GLINT, WINDOW_POWER } from './renderer.constants';
import type { LightFrame } from './renderer.type';
import type { WindowPower } from './window-light.type';

const windowPower = ({ clock: { night }, weather, strength }: LightFrame): WindowPower => {
  const isWet = weather.isRaining || weather.isMisty;
  return {
    core: (WINDOW_POWER.core + WINDOW_POWER.coreAtNight * night) * strength,
    halo: (WINDOW_POWER.halo + WINDOW_POWER.haloAtNight * night + (isWet ? WINDOW_POWER.haloWhenWet : 0)) * strength,
    glint: isWet ? 0 : (1 - night) * GLINT * strength,
  };
};

export { windowPower };
