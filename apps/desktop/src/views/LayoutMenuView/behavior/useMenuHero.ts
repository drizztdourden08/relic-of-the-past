/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import type { HudMenuHero } from '../../../compounds/HudNodeRenderer';
import { useHeroAnchor } from '../../EnhancedPauseView/behavior/useHeroAnchor';
import { useHeroWearing } from '../../EnhancedPauseView/behavior/useHeroWearing';
import { heroPoses } from './hero-poses';

const useMenuHero = (active: boolean): HudMenuHero | null => {
  const { sheet, row } = useHeroWearing();
  const anchor = useHeroAnchor(active);
  const poses = useMemo(heroPoses, []);

  return useMemo(
    () => (sheet && row ? { sheet, row, poses, inGame: anchor ? { ...anchor, unit: 1 } : null } : null),
    [anchor, poses, row, sheet],
  );
};

export { useMenuHero };
