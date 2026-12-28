/* @layer renderer-app @kind logic */
import type { DevCore, LiveSprite } from '@rotp/game-core';
import { BOSS_PHASES } from './boss-phases.constants';
import type { BossPhase } from './fight.type';

const bossPhase = (core: DevCore, main: LiveSprite, parts: readonly LiveSprite[]): BossPhase | null =>
  BOSS_PHASES[main.type]?.(core, main, parts) ?? null;

export { bossPhase };
