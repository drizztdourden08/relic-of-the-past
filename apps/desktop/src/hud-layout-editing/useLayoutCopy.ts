/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import type { HudLayout } from '@rotp/hud';
import { copyLayout } from '@app/hud/hud-copy';
import { errorText } from '@app/storage/localized-error';
import { useCopyProblem } from './useCopyProblem';

const useLayoutCopy = (draft: HudLayout | null, commit: (layout: HudLayout) => Promise<HudLayout | null>) => {
  const showProblem = useCopyProblem();

  return useCallback(async (name: string): Promise<HudLayout | null> => {
    if (!draft) return null;
    try {
      return await commit(await copyLayout(draft, name.trim()));
    } catch (err) {
      showProblem(errorText(err));
      return null;
    }
  }, [commit, draft, showProblem]);
};

export { useLayoutCopy };
