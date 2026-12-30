/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import type { HudMenuHero } from '../../../compounds/HudNodeRenderer';
import { useHeroAnchor } from '../../EnhancedPauseView/behavior/useHeroAnchor';
import { createHeroPictures } from '@app/game/hero-picture';
import { useHeroWearing } from '@app/game/player-sheet/useHeroWearing';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { heroPoses } from './hero-poses';

const useMenuHero = (active: boolean): HudMenuHero | null => {
  const { sheet, row } = useHeroWearing();
  const anchor = useHeroAnchor(active);
  const poses = useMemo(heroPoses, []);
  const gear = useGameUIStore(({ equipment: { sword, shield, armor, gloves } }) => [sword, shield, armor, gloves].join('|'));
  const equipped = useMemo(() => (gear && row ? createHeroPictures() : undefined), [gear, row]);

  return useMemo(
    () => (sheet && row ? { sheet, row, poses, equipped, inGame: anchor ? { ...anchor, unit: 1 } : null } : null),
    [anchor, equipped, poses, row, sheet],
  );
};

export { useMenuHero };
