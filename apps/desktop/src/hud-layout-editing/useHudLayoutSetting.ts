/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import { listLayouts } from '@app/hud/layout-document-io';
import { useEditorSchemes } from './useEditorSchemes';
import { useLayoutInUseChoice } from './useLayoutInUseChoice';
import type { HudLayout } from '@rotp/hud';

const useHudLayoutSetting = () => {
  const inUse = useLayoutInUseChoice(useEditorSchemes());
  const [layouts, setLayouts] = useState<readonly HudLayout[]>([]);

  useEffect(() => {
    const abort = new AbortController();
    void listLayouts().then((found) => {
      if (!abort.signal.aborted) setLayouts(found);
    });
    return () => { abort.abort(); };
  }, []);

  return { inUse, layouts };
};

export { useHudLayoutSetting };
