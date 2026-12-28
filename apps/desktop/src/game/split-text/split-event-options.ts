/* @layer renderer-app @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { FINISH_EVENT, HOST_EVENT_CODES, ledgerEvent, MANUAL_EVENT } from '@rotp/run-record';
import { checkName } from '../record-text';
import { eventChecks } from './event-checks';
import { eventLabel } from './event-label';
import { SPLIT_GROUP_OF, SPLIT_GROUP_ORDER } from './split-text.constants';
import type { SplitEventOption } from './split-text.type';

const hostOptions = (t: I18n['t']): SplitEventOption[] =>
  Object.keys(HOST_EVENT_CODES)
    .filter((event) => event !== FINISH_EVENT)
    .map((event) => ({ event, group: 'story', label: eventLabel(event, t) }));

const ledgerOptions = (): SplitEventOption[] =>
  [...eventChecks().entries()].flatMap(([bit, check]) => {
    const group = check.eventGroup === undefined ? undefined : SPLIT_GROUP_OF[check.eventGroup];
    return group === undefined ? [] : [{ event: ledgerEvent(bit), group, label: checkName(check) }];
  });

const groupRank = (option: SplitEventOption): number => SPLIT_GROUP_ORDER.indexOf(option.group);

const byGroupThenLabel = (a: SplitEventOption, b: SplitEventOption): number => {
  const gap = groupRank(a) - groupRank(b);
  return gap === 0 ? a.label.localeCompare(b.label) : gap;
};

const splitEventOptions = (t: I18n['t']): SplitEventOption[] => {
  const manual: SplitEventOption = { event: MANUAL_EVENT, group: 'manual', label: eventLabel(MANUAL_EVENT, t) };
  const options = [...hostOptions(t), ...ledgerOptions(), manual];
  return options.sort(byGroupThenLabel);
};

export { splitEventOptions };
