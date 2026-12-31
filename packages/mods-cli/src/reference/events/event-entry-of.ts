/* @layer packages @kind logic */
import type { RuleHook } from '@rotp/mod-rules';
import { EVENT_ENTRIES } from './event-entries.constants';
import type { EventEntry } from './event-entry.type';

const eventEntryOf = (hook: RuleHook): EventEntry | undefined => EVENT_ENTRIES.get(hook);

export { eventEntryOf };
