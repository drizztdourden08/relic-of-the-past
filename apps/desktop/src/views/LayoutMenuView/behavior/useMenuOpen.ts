/* @layer renderer-hud @kind hook */
import { useGameUIStore } from '@app/stores/game-ui-store';
import { usePauseMenuStore } from '@app/stores/pause-menu-store';

const useMenuOpen = (): boolean => {
  const browsing = usePauseMenuStore((s) => s.state.phase === 'browsing' || s.state.phase === 'assigning');
  const holding = useGameUIStore((s) => s.hostMenu.holding);
  return browsing && holding;
};

export { useMenuOpen };
