/* @layer renderer-components @kind logic */
import type { EntityLight, ShadowCastingProject } from '@rotp/game-core';

const changeEntity = (project: ShadowCastingProject, id: string, patch: Partial<EntityLight>): ShadowCastingProject => ({
  ...project, entities: { ...project.entities, list: project.entities.list.map((light) => (light.id === id ? { ...light, ...patch } : light)) },
});

export { changeEntity };
