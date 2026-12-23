/* @layer renderer-hud @kind hook */
import { useEffect, useMemo, useState } from 'react';
import { captureGameFrameBlob } from '@rotp/game-core';
import type { HudMenu } from '@rotp/hud';
import { menuShowsSnapshot } from './menu-shows-snapshot';

const useGameSnapshot = (menu: HudMenu, drawn: boolean): string | null => {
  const wanted = useMemo(() => menuShowsSnapshot(menu), [menu]);
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!drawn || !wanted) return;
    let live = true;
    let made: string | null = null;
    void captureGameFrameBlob().then((blob) => {
      if (!live || !blob) return;
      made = URL.createObjectURL(blob);
      setUrl(made);
    });
    return () => {
      live = false;
      setUrl(null);
      if (made) URL.revokeObjectURL(made);
    };
  }, [drawn, wanted]);

  return url;
};

export { useGameSnapshot };
