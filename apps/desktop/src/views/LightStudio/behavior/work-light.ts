/* @layer renderer-components @kind logic */
import type { ShadowMood } from '@rotp/game-core';

const workLight = (mood: ShadowMood): ShadowMood =>
  ({ ...mood, colors: { ...mood.colors, vignette: 0 }, air: { ...mood.air, depth: 0, shafts: 0 } });

export { workLight };
