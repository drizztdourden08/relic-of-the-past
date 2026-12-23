/* @layer renderer-hud @kind hook */
import { useEffect, useState } from 'react';
import type { HudQuickMenu } from '@rotp/hud';
import { setQuickMenuListener } from '@app/input/quick-menu';
import { useLayoutMenuStore } from '@app/stores/layout-menu-store';
import type { QuickRelay } from '../QuickMenuLayer.type';
import { canOpenQuick } from './can-open-quick';
import { createQuickRelay } from './create-quick-relay';

const useQuickOpen = ({ game }: HudQuickMenu): { open: boolean; relay: QuickRelay } => {
  const [relay] = useState(createQuickRelay);
  const open = useLayoutMenuStore((s) => s.quickOpen);
  const setOpen = useLayoutMenuStore((s) => s.setQuickOpen);

  useEffect(() => {
    setQuickMenuListener({
      walks: game !== 'stop',
      onOpen: () => {
        const opens = canOpenQuick();
        if (opens) setOpen(true);
        return opens;
      },
      onStep: (on) => relay.send({ kind: 'press', on }),
      onRelease: () => {
        relay.send({ kind: 'release' });
        setOpen(false);
      },
    });
    return () => {
      setQuickMenuListener(null);
      setOpen(false);
    };
  }, [game, relay, setOpen]);

  return { open, relay };
};

export { useQuickOpen };
