/* @layer renderer-app @kind logic */
import type { ShadowCastingProject, ShadowPart } from '@rotp/game-core';
import { changeObject } from './change-object';

const changePart = (
  project: ShadowCastingProject, place: { object: string; part: string }, patch: Partial<ShadowPart>,
): ShadowCastingProject => changeObject(project, place.object, (object) => ({
  ...object, parts: object.parts.map((part) => (part.id === place.part ? { ...part, ...patch } : part)),
}));

export { changePart };
