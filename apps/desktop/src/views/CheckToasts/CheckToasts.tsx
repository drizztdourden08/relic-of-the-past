/* @layer renderer-components @kind component */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { shownItemOf } from '@rotp/game-data';
import type { RunContext } from '@rotp/game-data';
import {
  getSessionState, namedPlacementView, runKindOfSession, subscribeSessionStore,
} from '@app/game/randomizer-client';
import { CheckCard } from '@app/compounds/ChecksTracker';
import { CHECKS_PREF_KEY, NOTIFY_WHEN_CLOSED_PREF } from '@app/views/ChecksWidget/ChecksWidget.constants';
import { useSettings, useText, useWidgetPref } from '@drizztdourden08/brock-react';
import type { AppSettings } from '@app/settings.type';
import { useTrackerPresenceStore } from '@app/stores/tracker-presence-store';
import { localizeNotice } from './behavior/localize-notice';
import { useCheckToasts } from './behavior/useCheckToasts';
import { useOnlineNoticeToasts } from './behavior/useOnlineNoticeToasts';
import { OnlineNoticeToast } from './sub-components/OnlineNoticeToast';
import { PlayAreaNotice } from './sub-components/PlayAreaNotice';
import type { PlayAreaNoticeItem } from './sub-components/PlayAreaNotice.type';
import { checkName } from '@app/game/record-text';
import { TOAST_DURATION_MS } from './CheckToasts.constants';
import type { CheckToastsProps } from './CheckToasts.type';
import './CheckToasts.css';

const CheckToasts = ({ width, height }: CheckToastsProps) => {
  const { settings } = useSettings<AppSettings>();
  const notify = settings.notifyCheckFound;
  const [notifyWhenClosed] = useWidgetPref<boolean>(CHECKS_PREF_KEY, NOTIFY_WHEN_CLOSED_PREF, true);
  const trackerOpen = useTrackerPresenceStore((state) => state.open);
  const { entries, dismiss } = useCheckToasts(notify && (trackerOpen || notifyWhenClosed));
  const text = useText();
  const notices = useOnlineNoticeToasts();
  const [sessionState, setSessionState] = useState(() => getSessionState());
  useEffect(() => subscribeSessionStore(setSessionState), []);
  const run: RunContext = useMemo(() => {
    const view = namedPlacementView(sessionState.placement, sessionState.foreignOwners, text);
    return { kind: runKindOfSession(sessionState), placedItems: view.itemByCheck, foreignItems: view.foreignByCheck };
  }, [sessionState, text]);

  const toasts: PlayAreaNoticeItem[] = useMemo(() => entries.flatMap(({ id, check, paid }) => {
    if (check.statusOnly) return [];
    return [{
      id,
      label: checkName(check),
      content: (
        <Box className="check-toast">
          <CheckCard
            check={check} status="completed" item={shownItemOf({ check, run, receipt: paid })}
            foreignItem={run.foreignItems?.get(check.id)}
          />
        </Box>
      ),
    }];
  }), [entries, run]);

  const noticeToasts: PlayAreaNoticeItem[] = useMemo(() => notices.entries.map(({ id, notice: given }) => {
    const notice = localizeNotice(given, text);
    return { id, label: notice.text, content: <OnlineNoticeToast notice={notice} /> };
  }), [notices.entries, text]);

  const allToasts = useMemo(() => [...toasts, ...noticeToasts], [toasts, noticeToasts]);
  const { dismiss: dismissNotice } = notices;
  const dismissAny = useCallback((id: string) => {
    dismiss(id);
    dismissNotice(id);
  }, [dismiss, dismissNotice]);
  const style = useMemo(() => ({
    width,
    height,
    '--notice-item': settings.hudHighlightPrimary,
    '--notice-player': settings.hudHighlightSecondary,
  }), [width, height, settings]);

  return (
    <Box className="game-layer__picture check-toasts" style={style}>
      {allToasts.length > 0 && (
        <Box className="play-area-notices">
          {allToasts.map((item) => (
            <PlayAreaNotice key={item.id} item={item} duration={TOAST_DURATION_MS} onDismiss={dismissAny} />
          ))}
        </Box>
      )}
    </Box>
  );
};

export { CheckToasts };
