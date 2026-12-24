/* @layer renderer-components @kind logic */
import type { TriggerSourceRow } from '@rotp/game-data';
import type { FactWords, SpeakerKind } from './entry-words.type';
import type { TriggerFacts } from './entry.type';

const isSpeaker = (by: TriggerSourceRow['by'] | null): by is SpeakerKind =>
  by !== null && by !== 'actor' && by !== 'item';

const whoOf = (facts: TriggerFacts, words: FactWords): string =>
  (isSpeaker(facts.by) ? words.speakers[facts.by] : facts.who);

export { whoOf };
