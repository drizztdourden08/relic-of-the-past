/* @layer renderer-components @kind logic */
import type { GroundParts } from '@rotp/game-core';
import { liveSettingsNow } from '@app/game/live-settings';

const wantsHdGround = (): GroundParts | null => {
  const settings = liveSettingsNow();
  if (!settings || settings.vanillaSafe) return null;
  const hasGrass = settings.hdGround === true, hasStone = settings.hdStone === true, hasWalls = settings.hdWalls === true;
  return hasGrass || hasStone || hasWalls ? { hasGrass, hasStone, hasWalls, hasSpikes: false, hasBlades: false } : null;
};

export { wantsHdGround };
