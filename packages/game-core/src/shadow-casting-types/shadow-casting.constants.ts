/* @layer shared-types @kind data */
import { EMPTY_ENTITY_LIGHTS } from '../entity-light-types';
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
  entities: EMPTY_ENTITY_LIGHTS,
  screens: {},
  rooms: { daylight: null, showsAdded: false, added: [], places: {}, rooms: {} },
};

export { EMPTY_SHADOW_PROJECT };
