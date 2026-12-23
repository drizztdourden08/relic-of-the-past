/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useState } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { listImportedHuds } from '@app/hud/imported-huds';
import type { HudLayout } from '@rotp/hud';
import type { InstalledHudPack } from '@rotp/packs';
import { HUD_PART_LABELS } from './hud-part-labels.constants';

const useImportedHuds = (layouts: readonly HudLayout[]) => {
  const t = useT();
  const text = useText();
  const [huds, setHuds] = useState<readonly InstalledHudPack[]>([]);

  useEffect(() => {
    const cancel = new AbortController();
    void listImportedHuds()
      .then((found) => { if (!cancel.signal.aborted) setHuds(found); })
      .catch(() => undefined);
    return () => cancel.abort();
  }, [layouts]);

  const describe = useCallback((layoutId: string): string | undefined => {
    const summary = huds.find((hud) => hud.summary.layoutId === layoutId)?.summary;
    if (!summary) return undefined;
    const parts = summary.parts.map((part) => text(HUD_PART_LABELS[part])).join(', ');
    return summary.author === '' ? parts : t('hud-editor:packs.about', { author: summary.author, parts });
  }, [huds, t, text]);

  return { huds, describe };
};

export { useImportedHuds };
