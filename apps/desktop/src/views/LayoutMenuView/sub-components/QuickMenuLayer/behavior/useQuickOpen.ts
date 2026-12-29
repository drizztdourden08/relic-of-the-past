/* @layer renderer-hud @kind hook */
import { useEffect, useState } from 'react';
import type { HudQuickMenu } from '@rotp/hud';
import { setQuickMenuListener } from '@app/input/quick-menu';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { useLayoutMenuStore } from '@app/stores/layout-menu-store';
import { QUICK_CANCEL } from '../../../LayoutMenuView.constants';
import type { QuickRelay } from '../QuickMenuLayer.type';
import { canOpenQuick } from './can-open-quick';
import { createQuickRelay } from './create-quick-relay';
import { quickTiming } from './quick-timing';

const useQuickOpen = (quick: HudQuickMenu): { open: boolean; relay: QuickRelay } => {
  const [relay] = useState(createQuickRelay);
  const open = useLayoutMenuStore((s) => s.quickOpen);
  const setOpen = useLayoutMenuStore((s) => s.setQuickOpen);

  useEffect(() => {
    if (useFedCoreStore.getState().fed) return undefined;
    setQuickMenuListener({
      walks: quick.game !== 'stop',
      cancel: quick.cancel ?? QUICK_CANCEL,
      repeat: quickTiming(quick),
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
      onCancel: () => {
        relay.send({ kind: 'closed' });
        setOpen(false);
      },
    });
    return () => {
      setQuickMenuListener(null);
      setOpen(false);
    };
  }, [quick, relay, setOpen]);

  return { open, relay };
};

export { useQuickOpen };
