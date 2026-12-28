/* @layer renderer-lib @kind logic */
import { getCheck } from '@rotp/game-data';
import type { CheckId } from '@rotp/game-data';
import type { StreamNotice } from '@rotp/stream-views';
import { liveSettingsNow } from '@app/game/live-settings';
import { isToastQuiet } from '@app/game/play-quiet';
import { checkName } from '@app/game/record-text';
import { getCompletedChecks, onCompletedChecksChanged } from '@app/game/tracker';
import { inGameLanguage } from '@app/shell/game-locale';
import { createBook } from './create-book';
import { TOAST_LOAD_QUIET_MS, TOAST_MAX_BURST, TOAST_MAX_VISIBLE } from '../stream-feed.constants';
import type { BookEdit, Stop } from '../stream-feed.type';

const isHeld = (count: number): boolean =>
  count === 0 || count > TOAST_MAX_BURST || liveSettingsNow()?.notifyCheckFound !== true || isToastQuiet(TOAST_LOAD_QUIET_MS);

const attachToasts = (edit: BookEdit<StreamNotice>): Stop => {
  const state = { known: new Set<CheckId>(getCompletedChecks()), serial: 0 };
  const toastOf = (id: CheckId): StreamNotice => {
    const text = inGameLanguage(() => checkName(getCheck(id)));
    return { id: `stream-check-${state.serial++}`, kind: 'check', text, parts: [{ text }] };
  };
  return onCompletedChecksChanged((checks) => {
    const next = new Set<CheckId>(checks);
    const added = [...next].filter((id) => !state.known.has(id));
    state.known = next;
    if (isHeld(added.length)) return;
    edit((entries) => [...entries, ...added.map(toastOf)].slice(-TOAST_MAX_VISIBLE));
  });
};

const toastBook = createBook<StreamNotice>(attachToasts);

export { toastBook };
