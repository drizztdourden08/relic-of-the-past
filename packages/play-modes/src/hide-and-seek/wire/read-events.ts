/* @layer package @kind logic */
import type { HideEvent } from '../game/hide-game.type';
import { readEvent } from './read-event';
import { MAX_EVENTS } from './wire.constants';

const readEvents = (value: unknown): HideEvent[] | null => {
  if (!Array.isArray(value) || value.length > MAX_EVENTS) return null;
  const events = value.map(readEvent).filter((event): event is HideEvent => event !== null);
  return events.length === value.length ? events : null;
};

export { readEvents };
