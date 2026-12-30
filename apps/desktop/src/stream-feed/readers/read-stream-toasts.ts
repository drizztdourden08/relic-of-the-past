/* @layer renderer-lib @kind logic */
import type { RunContext } from '@rotp/game-data';
import type { StreamNotice } from '@rotp/stream-views';
import { checkName } from '@app/game/record-text';
import { inGameLanguage } from '@app/shell/game-locale';
import { useShownToastsStore } from '@app/stores/shown-toasts-store';
import type { ShownCheck } from '@app/stores/shown-toasts-store';
import { checkNoticeValues } from '@app/views/CheckToasts/behavior/check-notice-values';
import { inShownOrder } from '@app/views/CheckToasts/behavior/in-shown-order';
import { momentLines } from '@app/views/CheckToasts/behavior/moment-lines';
import { checkCardNow } from './check-card-now';
import { CHECK_NOTICE_KIND, HIDDEN_NOTICE_KINDS } from '../stream-feed.constants';
import { shownNotice } from './shown-notice';
import { shownRun } from './shown-run';

const checkToast = (entry: ShownCheck, run: RunContext): StreamNotice => {
  const { id, check, paid } = entry;
  const text = checkName(check);
  return {
    id,
    kind: CHECK_NOTICE_KIND,
    text,
    parts: [{ text }],
    values: checkNoticeValues(entry, run),
    card: checkCardNow(check, run, paid),
    more: momentLines(entry),
  };
};

const readStreamToasts = (): StreamNotice[] => {
  const { checks, notices, shown } = useShownToastsStore.getState();
  if (shown.length === 0) return [];
  const run = shownRun();
  return inGameLanguage(() => [
    ...(run.hidesPlaces === true ? [] : inShownOrder(checks, shown)).map((entry) => checkToast(entry, run)),
    ...inShownOrder(notices, shown).filter(({ notice }) => !HIDDEN_NOTICE_KINDS.has(notice.kind)).map(shownNotice),
  ]);
};

export { readStreamToasts };
