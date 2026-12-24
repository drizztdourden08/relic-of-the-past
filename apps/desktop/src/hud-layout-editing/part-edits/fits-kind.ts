/* @layer renderer-components @kind logic */
import { inputProblem } from '@rotp/hud';
import type { HudInputKind } from '@rotp/hud';

const fitsKind = (kind: HudInputKind, value: unknown): boolean =>
  inputProblem({ kind, value, path: '', insidePart: true }) === null;

export { fitsKind };
