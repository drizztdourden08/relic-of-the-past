/* @layer renderer-hud @kind component */
import { useQuickOpen } from '../../behavior/useQuickOpen';
import type { QuickMenuProps } from '../../QuickMenuLayer.type';
import { QuickSession } from '../QuickSession';

const QuickMenu = (props: QuickMenuProps) => {
  const { quick } = props;

  const { open, relay } = useQuickOpen(quick);
  return open ? <QuickSession quick={quick} relay={relay} /> : null;
};

export { QuickMenu };
