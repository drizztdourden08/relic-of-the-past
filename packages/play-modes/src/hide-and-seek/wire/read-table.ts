/* @layer package @kind logic */
import type { HideEvent } from '../game/hide-game.type';
import { HIDE_LIMITS } from '../rules/hide-rules.constants';
import { parseHideRules } from '../rules/parse-hide-rules';
import type { HideTable } from '../table/hide-table.type';
import { isFields, isText } from './guards';
import { readEvent } from './read-event';
import { MAX_EVENTS } from './wire.constants';

const textsOf = (value: unknown): string[] | null => (
  Array.isArray(value) && value.length <= HIDE_LIMITS.players.max && value.every(isText) ? value : null
);

const readTable = (value: unknown): HideTable | null => {
  if (!isFields(value) || !isFields(value.setup) || !Array.isArray(value.events) || value.events.length > MAX_EVENTS) return null;
  const { id, host, setup } = value;
  const parsed = parseHideRules(setup.rules);
  const players = textsOf(setup.players);
  const ready = textsOf(value.ready);
  if (!parsed.ok || players === null || ready === null || !isText(id) || !isText(host) || !isText(setup.seed)) return null;
  const events = value.events.map(readEvent).filter((event): event is HideEvent => event !== null);
  if (events.length !== value.events.length) return null;
  const firstHider = isText(setup.firstHider) ? { firstHider: setup.firstHider } : {};
  return { id, host, setup: { rules: parsed.rules, players, seed: setup.seed, ...firstHider }, events, ready };
};

export { readTable };
