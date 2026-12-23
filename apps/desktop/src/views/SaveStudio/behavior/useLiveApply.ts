/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { pendingGroups } from '@rotp/game-core';
import { applyLiveWrites } from '@app/game/save-studio-live';
import { NO_GROUPS } from './live-apply.constants';
import type { LiveApply, LiveApplyParams, LiveOutcome } from './live-apply.type';

const useLiveApply = ({ target, draft, live }: LiveApplyParams): LiveApply => {
  const [outcome, setOutcome] = useState<LiveOutcome | null>(null);
  const { offer, key, block, refresh } = live;
  const groups = useMemo(() => (draft === null || block === null ? NO_GROUPS : pendingGroups(draft)), [draft, block]);
  const bytes = groups.flat().length;

  useEffect(() => {
    setOutcome(null);
  }, [key]);

  const apply = useCallback(() => {
    if (target === null || bytes === 0) return;
    const reason = applyLiveWrites(target, groups);
    setOutcome(reason === null ? { ok: true, bytes } : { ok: false, reason });
    refresh();
  }, [target, groups, bytes, refresh]);

  return { offer, bytes, outcome, apply };
};

export { useLiveApply };
