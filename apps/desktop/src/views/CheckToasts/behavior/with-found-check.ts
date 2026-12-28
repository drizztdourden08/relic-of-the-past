/* @layer renderer-components @kind logic */
import type { CheckToastEntry, FoundCheck } from '../CheckToasts.type';
import { MOMENT_MS } from '../CheckToasts.constants';

const isEvent = ({ check }: FoundCheck): boolean => check.kind === 'event';

const belongsTo = (moment: CheckToastEntry | undefined, found: FoundCheck): moment is CheckToastEntry =>
  moment !== undefined && found.at - moment.at < MOMENT_MS && (isEvent(moment) || isEvent(found));

const withFoundCheck = (entries: readonly CheckToastEntry[], found: FoundCheck): CheckToastEntry[] => {
  const moment = entries.at(-1);
  if (!belongsTo(moment, found)) return [...entries, { ...found, more: [] }];
  const { check, at, paid } = found;
  const leads = isEvent(moment) && !isEvent(found);
  const joined = leads
    ? { ...moment, check, paid, at, more: [moment.check, ...moment.more] }
    : { ...moment, at, more: [...moment.more, check] };
  return [...entries.slice(0, -1), joined];
};

export { withFoundCheck };
