/* @layer shared-game @kind logic */
import type { AssigningState, PauseContext, PauseEvent, PauseState } from './pause.type';
import { ASSIGNING_END_EVENT_TYPES } from './assigning-events.constants';
import { reduceNavigation } from './reduce-navigation';
import { settleAssigning } from './settle-assigning';

const reduceAssigning = (state: AssigningState, event: PauseEvent, ctx: PauseContext): PauseState => {
  if (ASSIGNING_END_EVENT_TYPES.has(event.type)) return settleAssigning(state);
  if (event.type === 'focus' || event.type === 'screen') return reduceNavigation(settleAssigning(state), event, ctx);
  return state;
};

export { reduceAssigning };
