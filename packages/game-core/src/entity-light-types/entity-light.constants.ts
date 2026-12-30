/* @layer shared-types @kind constants */
import type { EntityLightProject } from './entity-light.type';

const EMPTY_ENTITY_LIGHTS: EntityLightProject = { version: 1, strength: 1, glowStrength: 1, kinds: [], entities: [] };

export { EMPTY_ENTITY_LIGHTS };
