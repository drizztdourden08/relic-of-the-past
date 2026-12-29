/* @layer renderer-app @kind logic */
import type { ShadowCastingProject, ShadowObject } from '@rotp/game-core';

const changeObject = (
  project: ShadowCastingProject, objectId: string, change: (object: ShadowObject) => ShadowObject,
): ShadowCastingProject => ({
  ...project, objects: project.objects.map((object) => (object.id === objectId ? change(object) : object)),
});

export { changeObject };
