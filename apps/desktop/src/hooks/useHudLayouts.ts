/* @layer renderer-hud @kind hook */
import { useEffect, useState } from 'react';
import type { HudLayout } from '@rotp/hud';
import { listLayouts } from '@app/hud/layout-document-io';

const useHudLayouts = (): readonly HudLayout[] => {
  const [layouts, setLayouts] = useState<readonly HudLayout[]>([]);

  useEffect(() => {
    const abort = new AbortController();
    void listLayouts()
      .then((found) => {
        if (!abort.signal.aborted) setLayouts(found);
      })
      .catch(() => undefined);
    return () => { abort.abort(); };
  }, []);

  return layouts;
};

export { useHudLayouts };
