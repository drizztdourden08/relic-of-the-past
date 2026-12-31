/* @layer packages @kind logic */
import type { RuleHook } from '@rotp/mod-rules';
import { CHANGE_EVENTS } from './change-events.constants';
import type { EventEntry } from './event-entry.type';
import { WATCH_EVENTS } from './watch-events.constants';

const ENTRIES = new Map<string, EventEntry>(Object.entries({ ...WATCH_EVENTS, ...CHANGE_EVENTS }));

const eventEntryOf = (hook: RuleHook): EventEntry | undefined => ENTRIES.get(hook);

export { eventEntryOf };
