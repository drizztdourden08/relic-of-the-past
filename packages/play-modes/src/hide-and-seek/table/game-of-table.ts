/* @layer package @kind logic */
import { applyHideEvent } from '../game/apply-hide-event';
import type { HideGame } from '../game/hide-game.type';
import { openHideGame } from '../game/open-hide-game';
import type { HideTable } from './hide-table.type';

const gameOfTable = ({ setup, events }: Pick<HideTable, 'setup' | 'events'>, at: number): HideGame => (
  applyHideEvent(events.reduce(applyHideEvent, openHideGame(setup)), { kind: 'time', at })
);

export { gameOfTable };
