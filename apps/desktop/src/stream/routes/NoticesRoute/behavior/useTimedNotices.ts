/* @layer renderer-app @kind hook */
import { useEffect, useRef, useState } from 'react';
import type { StreamNotice } from '@rotp/stream-views';
import { MS_PER_SECOND, NOTICE_TICK_MS } from '../../../stream.constants';

const useTimedNotices = (shown: readonly StreamNotice[], seconds: number, max: number): readonly StreamNotice[] => {
  const seenAt = useRef(new Map<string, number>());
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), NOTICE_TICK_MS);
    return () => window.clearInterval(timer);
  }, []);

  const ids = new Set(shown.map(({ id }) => id));
  seenAt.current.forEach((_, id) => {
    if (!ids.has(id)) seenAt.current.delete(id);
  });
  shown.forEach(({ id }) => {
    if (!seenAt.current.has(id)) seenAt.current.set(id, now);
  });

  return shown.filter(({ id }) => now - (seenAt.current.get(id) ?? now) < seconds * MS_PER_SECOND).slice(-max);
};

export { useTimedNotices };
