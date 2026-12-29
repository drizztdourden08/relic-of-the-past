/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useRef, useState } from 'react';
import { deathLinkOnlineNotice, queueNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import type { NoticeEntry, OnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import { onlineEvents } from '@drizztdourden08/brock-randomizer/session';
import { useSettings } from '@drizztdourden08/brock-react';
import { isNoticeKindShown } from '@rotp/randomizer';
import type { AppSettings } from '@app/settings.type';
import { isToastQuiet } from '@app/game/play-quiet';
import { onFileEntered } from '@app/game/randomizer-client/file-in-play';
import { isTakenAhead } from '@app/randomizer/rotp-randomizer/taken-ahead';
import { receivedNotice } from './received-notice';

const useOnlineNoticeToasts = () => {
  const { settings } = useSettings<AppSettings>();
  const settingsRef = useRef(settings);
  settingsRef.current = settings;
  const [entries, setEntries] = useState<readonly NoticeEntry[]>([]);
  const serial = useRef(0);
  const lastConnection = useRef('');

  useEffect(() => {
    let unseen: OnlineNotice | null = null;
    const admit = (notice: OnlineNotice): void => {
      const isConnection = notice.kind === 'connection';
      if (isToastQuiet(0)) {
        if (isConnection) unseen = notice;
        return;
      }
      if (isConnection && notice.text === lastConnection.current) return;
      if (isConnection) lastConnection.current = notice.text;
      const now = Date.now();
      const nextId = (): string => `online-notice-${serial.current++}`;
      const shown = (kind: OnlineNotice['kind']): boolean => isNoticeKindShown(settingsRef.current, kind);
      setEntries((prev) => queueNotice({ entries: prev, notice, shown, now, nextId }));
    };
    const offEntered = onFileEntered(() => {
      if (unseen !== null) admit(unseen);
      unseen = null;
    });
    const offEvents = onlineEvents.add((event) => {
      if (event.type === 'notice' && event.notice.kind !== 'itemReceived') admit(event.notice);
      if (event.type === 'item-received' && !isTakenAhead(event.item.index)) admit(receivedNotice(event));
      if (event.type === 'death-link') admit(deathLinkOnlineNotice(event.notice));
    });
    return () => {
      offEntered();
      offEvents();
    };
  }, []);

  const dismiss = useCallback((id: string) => {
    setEntries((prev) => prev.filter((entry) => entry.id !== id));
  }, []);

  return { entries, dismiss, settings };
};

export { useOnlineNoticeToasts };
