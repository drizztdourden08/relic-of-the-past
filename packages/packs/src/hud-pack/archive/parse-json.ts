/* @layer shared-storage @kind logic */
import { HudPackError } from '../problem/hud-pack-error';
import type { HudPackProblem } from '../problem/hud-pack-problem.type';

const parseJson = (bytes: Uint8Array, problem: HudPackProblem): unknown => {
  try {
    return JSON.parse(new TextDecoder().decode(bytes)) as unknown;
  } catch {
    throw new HudPackError(problem);
  }
};

export { parseJson };
