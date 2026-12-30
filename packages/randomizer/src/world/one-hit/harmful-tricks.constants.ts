/* @layer shared-game @kind constants */
import type { LogicTrickId } from '../tricks/trick-logic.type';

const HARMFUL_TRICKS: ReadonlySet<LogicTrickId> = new Set<LogicTrickId>(['bomb-jump']);

export { HARMFUL_TRICKS };
