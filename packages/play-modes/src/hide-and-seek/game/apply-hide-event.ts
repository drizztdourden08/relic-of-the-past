/* @layer package @kind logic */
import type { HideEvent, HideGame } from './hide-game.type';
import { passTime } from './pass-time';
import { PLAYER_HANDLERS } from './player-handlers.constants';
import { TABLE_HANDLERS } from './table-handlers.constants';

const applyHideEvent = (game: HideGame, event: HideEvent): HideGame => {
  if (game.end !== null) return game;
  const passed = passTime(game, event.at);
  if (passed.end !== null) return passed;
  return 'player' in event ? PLAYER_HANDLERS[event.kind](passed, event.player) : TABLE_HANDLERS[event.kind](passed);
};

export { applyHideEvent };
