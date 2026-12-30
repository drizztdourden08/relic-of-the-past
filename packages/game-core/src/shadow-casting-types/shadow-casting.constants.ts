/* @layer shared-types @kind data */
import type { ShadowCastingProject } from './shadow-casting.type';

const EMPTY_SHADOW_PROJECT: ShadowCastingProject = {
  version: 2, strength: 1, mistStrength: 1,
  ground: [], skyColors: [],
  waterLevel: 0,
  objects: [],
  moods: [],
  rules: [],
  cycles: { light: [], dark: [] },
  lights: [],
  screens: {},
};

export { EMPTY_SHADOW_PROJECT };
