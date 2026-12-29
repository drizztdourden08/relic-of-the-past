/* @layer renderer-other @kind logic */
import type { ShadowCastingProject } from '@rotp/game-core';

const readShippedLight = async (): Promise<ShadowCastingProject | null> => {
  const answer = await fetch('data/shadow-casting.json');
  return answer.ok ? await answer.json() as ShadowCastingProject : null;
};

export { readShippedLight };
