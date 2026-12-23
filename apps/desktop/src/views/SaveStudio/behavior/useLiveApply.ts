/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { pendingWrites } from '@rotp/game-core';
import { applyLiveWrites } from '@app/game/save-studio-live';
import { NO_WRITES } from './live-apply.constants';
import type { LiveApply, LiveApplyParams, LiveOutcome } from './live-apply.type';

/**
 * Sends the pending bytes of the file in play to the running game. Offered only while the game holds
 * that file ready; the file is read again afterwards, so the draft starts over from what the game holds.
 */
const useLiveApply = ({ draft, live }: LiveApplyParams): LiveApply => {
  const [outcome, setOutcome] = useState<LiveOutcome | null>(null);
  const { offer, key, block, refresh } = live;
  const writes = useMemo(() => (draft === null || block === null ? NO_WRITES : pendingWrites(draft)), [draft, block]);

  useEffect(() => {
    setOutcome(null);
  }, [key]);

  const apply = useCallback(() => {
    if (writes.length === 0) return;
    const reason = applyLiveWrites(writes);
    setOutcome(reason === null ? { ok: true, bytes: writes.length } : { ok: false, reason });
    refresh();
  }, [writes, refresh]);

  return { offer, bytes: writes.length, outcome, apply };
};

export { useLiveApply };
