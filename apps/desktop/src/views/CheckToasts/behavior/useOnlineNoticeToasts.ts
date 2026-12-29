/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useRef, useState } from 'react';
import { queueNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import type { NoticeEntry, OnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import { useSettings } from '@drizztdourden08/brock-react';
import { isNoticeKindShown } from '@rotp/randomizer';
import type { AppSettings } from '@app/settings.type';
import { watchOnlineNotices } from './watch-online-notices';

const useOnlineNoticeToasts = () => {
  const { settings } = useSettings<AppSettings>();
  const settingsRef = useRef(settings);
  settingsRef.current = settings;
  const [entries, setEntries] = useState<readonly NoticeEntry[]>([]);
  const serial = useRef(0);

  useEffect(() => watchOnlineNotices((notice) => {
    const now = Date.now();
    const nextId = (): string => `online-notice-${serial.current++}`;
    const shown = (kind: OnlineNotice['kind']): boolean => isNoticeKindShown(settingsRef.current, kind);
    setEntries((prev) => queueNotice({ entries: prev, notice, shown, now, nextId }));
  }), []);

  const dismiss = useCallback((id: string) => {
    setEntries((prev) => prev.filter((entry) => entry.id !== id));
  }, []);

  return { entries, dismiss, settings };
};

export { useOnlineNoticeToasts };
