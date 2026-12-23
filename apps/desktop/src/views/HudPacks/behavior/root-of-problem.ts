/* @layer renderer-components @kind logic */
import type { HudShipProblem } from '@rotp/hud';
import { PROBLEM_ROOTS, SCREEN_ROOT } from '../HudPacks.constants';

const rootOfProblem = ({ path }: HudShipProblem): string =>
  PROBLEM_ROOTS.find((one) => path.split(/[.[]/).includes(one.part))?.root ?? SCREEN_ROOT;

export { rootOfProblem };
