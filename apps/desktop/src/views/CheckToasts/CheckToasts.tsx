/* @layer renderer-components @kind component */
import { useCallback, useMemo } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { CHECKS_PREF_KEY, NOTIFY_WHEN_CLOSED_PREF } from '@app/views/ChecksWidget/ChecksWidget.constants';
import { useSettings, useWidgetPref } from '@drizztdourden08/brock-react';
import type { AppSettings } from '@app/settings.type';
import { useLayoutNotices } from '@app/hooks/useLayoutNotices';
import { useCheckToasts } from './behavior/useCheckToasts';
import { useOnlineNoticeToasts } from './behavior/useOnlineNoticeToasts';
import { useRunContext } from './behavior/useRunContext';
import { useShownNotices } from './behavior/useShownNotices';
import { useTrackerOpen } from './behavior/useTrackerOpen';
import { useVisibleNotices } from './behavior/useVisibleNotices';
import { CheckMomentToast } from './sub-components/CheckMomentToast';
import { LayoutNotices } from './sub-components/LayoutNotices';
import { OnlineNoticeToast } from './sub-components/OnlineNoticeToast';
import { PlayAreaNotice } from './sub-components/PlayAreaNotice';
import type { PlayAreaNoticeItem } from './sub-components/PlayAreaNotice.type';
import { checkName } from '@app/game/record-text';
import { COMPACT_HEIGHT, MAX_VISIBLE,TOAST_DURATION_MS } from './CheckToasts.constants';
import type { CheckToastsProps } from './CheckToasts.type';
import './CheckToasts.css';

const CheckToasts = ({ width, height }: CheckToastsProps) => {
  const { settings } = useSettings<AppSettings>();
  const notify = settings.notifyCheckFound;
  const [notifyWhenClosed] = useWidgetPref<boolean>(CHECKS_PREF_KEY, NOTIFY_WHEN_CLOSED_PREF, true);
  const trackerOpen = useTrackerOpen();
  const { entries, dismiss } = useCheckToasts(notify && (trackerOpen || notifyWhenClosed));
  const notices = useOnlineNoticeToasts();
  const shownNotices = useShownNotices(notices.entries);
  const run = useRunContext();
  const skin = useLayoutNotices(height);

  const toasts: PlayAreaNoticeItem[] = useMemo(() => entries.map((moment) => ({
    id: moment.id,
    label: [moment.check, ...moment.more].map(checkName).join(', '),
    content: <CheckMomentToast moment={moment} run={run} />,
  })), [entries, run]);

  const noticeToasts: PlayAreaNoticeItem[] = useMemo(() => shownNotices.map(({ id, notice }) => ({
    id,
    label: notice.text,
    content: <OnlineNoticeToast notice={notice} />,
  })), [shownNotices]);

  const allToasts = useMemo(() => [...toasts, ...noticeToasts], [toasts, noticeToasts]);
  const visible = useVisibleNotices(allToasts, MAX_VISIBLE);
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
    <Box className="game-layer__picture check-toasts" style={style} data-compact={height < COMPACT_HEIGHT || undefined}>
      {skin && <LayoutNotices skin={skin} checks={entries} notices={shownNotices} run={run} onDismiss={dismissAny} />}
      {!skin && visible.length > 0 && (
        <Box className="play-area-notices">
          {visible.map((item) => (
            <PlayAreaNotice key={item.id} item={item} duration={TOAST_DURATION_MS} onDismiss={dismissAny} />
          ))}
        </Box>
      )}
    </Box>
  );
};

export { CheckToasts };
