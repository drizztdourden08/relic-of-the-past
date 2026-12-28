/* @layer renderer-app @kind logic */
import type { BossPhase } from './fight.type';

const ofTwo = (left: number, first: string, second: string): BossPhase =>
  (left > 0 ? { phase: 1, phases: 2, note: `${left} ${first}` } : { phase: 2, phases: 2, note: second });

export { ofTwo };
