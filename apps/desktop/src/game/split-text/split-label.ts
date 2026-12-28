/* @layer renderer-app @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { getDungeon } from '@rotp/game-data';
import { ledgerBitOf } from '@rotp/run-record';
import type { RunEventId } from '@rotp/run-record';
import { placeName } from '../record-text';
import { eventChecks } from './event-checks';
import { eventLabel } from './event-label';
import { fixedSplitNames } from './fixed-split-names';
import { PRIZE_BITS } from './split-text.constants';
import type { NamedSplit } from './split-text.type';

const palaceOfPrize = (event: RunEventId): string | null => {
  const bit = ledgerBitOf(event);
  if (bit === null || !PRIZE_BITS.includes(bit)) return null;
  const dungeonId = eventChecks().get(bit)?.dungeonId;
  return dungeonId === undefined ? null : placeName(getDungeon(dungeonId));
};

const splitLabel = (split: NamedSplit, t: I18n['t']): string => {
  const names = fixedSplitNames(t);
  return split.name ?? names[split.id] ?? names[split.event] ?? palaceOfPrize(split.event) ?? eventLabel(split.event, t);
};

export { splitLabel };
