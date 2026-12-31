/* @layer packages @kind constants */
import { CHANGE_EVENTS } from './change-events.constants';
import type { EventEntry } from './event-entry.type';
import { WATCH_EVENTS } from './watch-events.constants';

const EVENT_ENTRIES = new Map<string, EventEntry>(Object.entries({ ...WATCH_EVENTS, ...CHANGE_EVENTS }));

export { EVENT_ENTRIES };
