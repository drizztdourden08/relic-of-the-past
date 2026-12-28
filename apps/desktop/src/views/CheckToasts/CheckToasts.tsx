/* @layer renderer-components @kind component */
import { useCallback, useMemo } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { shownItemOf } from '@rotp/game-data';
import { CheckCard } from '@app/compounds/ChecksTracker';
import { CHECKS_PREF_KEY, NOTIFY_WHEN_CLOSED_PREF } from '@app/views/ChecksWidget/ChecksWidget.constants';
import { useSettings, useWidgetPref } from '@drizztdourden08/brock-react';
import type { AppSettings } from '@app/settings.type';
import { useLayoutNotices } from '@app/hooks/useLayoutNotices';
import { useCheckToasts } from './behavior/useCheckToasts';
import { useOnlineNoticeToasts } from './behavior/useOnlineNoticeToasts';
import { usePublishToasts } from './behavior/usePublishToasts';
import { useRunContext } from './behavior/useRunContext';
import { useShownNotices } from './behavior/useShownNotices';
import { useTrackerOpen } from './behavior/useTrackerOpen';
import { LayoutNotices } from './sub-components/LayoutNotices';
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
  const trackerOpen = useTrackerOpen();
  const { entries, dismiss } = useCheckToasts(notify && (trackerOpen || notifyWhenClosed));
  const notices = useOnlineNoticeToasts();
  usePublishToasts(entries, notices.entries);
  const shownNotices = useShownNotices(notices.entries);
  const run = useRunContext();
  const skin = useLayoutNotices(height);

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

  const noticeToasts: PlayAreaNoticeItem[] = useMemo(() => shownNotices.map(({ id, notice }) => ({
    id,
    label: notice.text,
    content: <OnlineNoticeToast notice={notice} />,
  })), [shownNotices]);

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
      {skin && <LayoutNotices skin={skin} checks={entries} notices={shownNotices} run={run} onDismiss={dismissAny} />}
      {!skin && allToasts.length > 0 && (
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
