/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import type { NoticeEntry } from '@drizztdourden08/brock-randomizer/archipelago';
import { useStreamerMode } from '@app/hooks/useStreamerMode';
import { localizeNotice } from './localize-notice';
import { maskNotice } from './mask-notice';

const useShownNotices = (entries: readonly NoticeEntry[]): readonly NoticeEntry[] => {
  const t = useT();
  const text = useText();
  const streaming = useStreamerMode();

  return useMemo(
    () => entries.map((entry) => {
      const notice = localizeNotice(entry.notice, text);
      return { ...entry, notice: streaming ? maskNotice(notice, t) : notice };
    }),
    [entries, streaming, t, text],
  );
};

export { useShownNotices };
