/* @layer renderer-components @kind hook */
import { isMainHudVisibleForMode } from '../../../hud/hud-visibility';
import { useGameUIStore } from '../../../stores/game-ui-store';
import type { HudRenderable } from '../GameOverlay.type';

const useShowsGoalCount = ({ showMainSlot, enhancedRenderable }: Pick<HudRenderable, 'enhancedRenderable' | 'showMainSlot'>): boolean => {
  const mode = useGameUIStore((s) => s.mode);
  const countsGoal = useGameUIStore((s) => s.goal.need > 0);
  const isLayoutDrawn = showMainSlot && enhancedRenderable;

  return countsGoal && !isLayoutDrawn && mode !== 'paused_menu' && isMainHudVisibleForMode(mode);
};

export { useShowsGoalCount };
