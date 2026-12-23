/* @layer renderer-hud @kind component */
import { usePlayableMenus } from '@app/hud/layout-menu';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { QuickMenu } from './sub-components/QuickMenu';

const QuickMenuLayer = () => {
  const { quick } = usePlayableMenus();
  const playing = useGameUIStore((s) => s.mode === 'gameplay');
  return quick && playing ? <QuickMenu quick={quick} /> : null;
};

export { QuickMenuLayer };
