/* @layer renderer-lib @kind logic */
import { shownItemOf } from '@rotp/game-data';
import type { RunContext } from '@rotp/game-data';
import type { StreamNotice } from '@rotp/stream-views';
import { checkName } from '@app/game/record-text';
import { inGameLanguage } from '@app/shell/game-locale';
import { useShownToastsStore } from '@app/stores/shown-toasts-store';
import type { ShownCheck } from '@app/stores/shown-toasts-store';
import { checkNoticeValues } from '@app/views/CheckToasts/behavior/check-notice-values';
import { CHECK_NOTICE_KIND, HIDDEN_NOTICE_KINDS } from '../stream-feed.constants';
import { maskedNotice } from './masked-notice';
import { maskedRun } from './masked-run';

const checkToast = (entry: ShownCheck, run: RunContext): StreamNotice => {
  const { id, check, paid } = entry;
  const text = checkName(check);
  return {
    id,
    kind: CHECK_NOTICE_KIND,
    text,
    parts: [{ text }],
    values: checkNoticeValues(entry, run),
    card: {
      checkId: check.id,
      item: shownItemOf({ check, run, receipt: paid }) ?? null,
      foreignItem: run.foreignItems?.get(check.id) ?? null,
    },
  };
};

const readStreamToasts = (): StreamNotice[] => {
  const { checks, notices } = useShownToastsStore.getState();
  if (checks.length === 0 && notices.length === 0) return [];
  const run = maskedRun();
  return inGameLanguage(() => [
    ...checks.filter(({ check }) => !check.statusOnly).map((entry) => checkToast(entry, run)),
    ...notices.filter(({ notice }) => !HIDDEN_NOTICE_KINDS.has(notice.kind)).map(maskedNotice),
  ]);
};

export { readStreamToasts };
