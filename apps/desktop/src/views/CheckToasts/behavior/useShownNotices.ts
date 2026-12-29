/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import type { NoticeEntry } from '@drizztdourden08/brock-randomizer/archipelago';
import { useStreamerMode } from '@app/hooks/useStreamerMode';
import { localizeNotice } from './localize-notice';

const useShownNotices = (entries: readonly NoticeEntry[]): readonly NoticeEntry[] => {
  const text = useText();
  const streaming = useStreamerMode();

  return useMemo(
    () => entries.map((entry) => ({ ...entry, notice: localizeNotice(entry.notice, { text, streaming }) })),
    [entries, streaming, text],
  );
};

export { useShownNotices };
