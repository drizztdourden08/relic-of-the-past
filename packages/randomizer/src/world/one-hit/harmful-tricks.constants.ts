/* @layer shared-game @kind constants */
import type { LogicTrickId } from '../tricks/trick-logic.type';

const HARMFUL_IN_DUNGEONS: readonly LogicTrickId[] = ['bomb-jump', 'bunny-revival'];

const HARMFUL_OUTDOORS: readonly LogicTrickId[] = ['fairy-water', 'surf-state'];

export { HARMFUL_IN_DUNGEONS, HARMFUL_OUTDOORS };
