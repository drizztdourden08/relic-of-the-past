/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { LIVE_IDLE, LIVE_RECHECK_MS } from './live-apply.constants';
import { readLiveFile } from './read-live-file';
import { sameLiveRead } from './same-live-read';
import { slotKey } from './slot-key';
import type { LiveFile, LiveFileParams, LiveRead } from './live-apply.type';

/**
 * Follows the running game for the selected file of its profile: what it offers, and the file's block
 * in memory while that file is in play. Reads again on a timer, and at once on refresh. A file of a
 * profile that does not run is never read.
 */
const useLiveFile = ({ selected, locked }: LiveFileParams): LiveFile => {
  const [read, setRead] = useState<LiveRead>(LIVE_IDLE);
  const target = locked ? selected : null;

  const refresh = useCallback(() => {
    const next = target === null ? LIVE_IDLE : readLiveFile(target);
    setRead((current) => (sameLiveRead(current, next) ? current : next));
  }, [target]);

  useEffect(() => {
    refresh();
    if (target === null) return undefined;
    const timer = setInterval(refresh, LIVE_RECHECK_MS);
    return () => clearInterval(timer);
  }, [refresh, target]);

  const current = target !== null && read.key === slotKey(target) ? read : LIVE_IDLE;

  return useMemo(() => ({ ...current, refresh }), [current, refresh]);
};

export { useLiveFile };
