/* @layer renderer-hud @kind hook */
import { useLayoutEffect, useState } from 'react';
import { wasmHostBirdAsked, wasmHostMapAsked } from '@rotp/game-core';
import type { HudMenu } from '@rotp/hud';
import type { MenuEngine } from '../LayoutMenuView.type';

const useMapOpening = ({ mapPresses = [] }: HudMenu, isReady: boolean, send: MenuEngine['send']): void => {
  const [asked, setAsked] = useState(() => wasmHostMapAsked() || wasmHostBirdAsked());

  useLayoutEffect(() => {
    if (!asked || !isReady) return;
    setAsked(false);
    mapPresses.forEach((press) => send(() => ({ kind: 'act', press })));
  }, [asked, isReady, mapPresses, send]);
};

export { useMapOpening };
