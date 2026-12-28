/* @layer renderer-app @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { ledgerBitOf } from '@rotp/run-record';
import type { RunEventId } from '@rotp/run-record';
import { checkName } from '../record-text';
import { eventChecks } from './event-checks';
import { fixedSplitNames } from './fixed-split-names';
import { hostEventNames } from './host-event-names';

const eventLabel = (event: RunEventId, t: I18n['t']): string => {
  const bit = ledgerBitOf(event);
  if (bit === null) return hostEventNames(t)[event] ?? fixedSplitNames(t)[event] ?? event;
  const check = eventChecks().get(bit);
  return check === undefined ? event : checkName(check);
};

export { eventLabel };
