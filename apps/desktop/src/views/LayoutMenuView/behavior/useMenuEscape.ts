/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { nav, useEscapeLayer } from '@drizztdourden08/brock-react';
import type { MenuEngine } from '../LayoutMenuView.type';
import { touchEvents } from './touch-events';

const useMenuEscape = (open: boolean, send: MenuEngine['send']): void => {
  useEscapeLayer(useMemo(() => ({
    isOpen: () => open && nav.active() === null,
    close: () => send(touchEvents.goBack),
  }), [open, send]));
};

export { useMenuEscape };
