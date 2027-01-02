/* @layer renderer-lib @kind logic */
import type { GameSettings } from '@rotp/features';

const showsSlidingTrap = ({ bugFixToggles, miscBugFixes, environmentSpriteToggles }: Pick<GameSettings, 'bugFixToggles' | 'miscBugFixes' | 'environmentSpriteToggles'>): boolean =>
  (bugFixToggles?.environmentSprites ?? miscBugFixes) && environmentSpriteToggles?.slidingTrap !== false;

export { showsSlidingTrap };
