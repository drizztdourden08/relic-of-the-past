/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { NoticeEntry } from '@drizztdourden08/brock-randomizer/archipelago';
import { useStreamerMode } from '@app/hooks/useStreamerMode';
import { maskNotice } from './mask-notice';

const useShownNotices = (entries: readonly NoticeEntry[]): readonly NoticeEntry[] => {
  const t = useT();
  const streaming = useStreamerMode();

  return useMemo(
    () => (streaming ? entries.map((entry) => ({ ...entry, notice: maskNotice(entry.notice, t) })) : entries),
    [entries, streaming, t],
  );
};

export { useShownNotices };
