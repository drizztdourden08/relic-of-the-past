/* @layer shared-game @kind logic */
import type { PauseContext, PauseEvent, PauseState } from './pause.type';
import { openScreen } from './open-screen';
import { reduceAssigning } from './reduce-assigning';
import { reduceBrowsing } from './reduce-browsing';

const reducePause = (state: PauseState, event: PauseEvent, ctx: PauseContext): PauseState => {
  if (event.type === 'opened') return openScreen('items', ctx);
  if (event.type === 'closed') return { phase: 'closed' };
  if (state.phase === 'assigning') return reduceAssigning(state, event, ctx);
  if (state.phase !== 'browsing') return state;
  return reduceBrowsing(state, event, ctx);
};

export { reducePause };
