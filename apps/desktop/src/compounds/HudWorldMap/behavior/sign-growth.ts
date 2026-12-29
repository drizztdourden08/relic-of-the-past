/* @layer renderer-hud @kind logic */
import type { WorldMapSight } from '@rotp/game-core';
import { GROWTH, MOST_GROWTH, WHOLE_SIGHT } from '../HudWorldMap.constants';

const signGrowth = ({ tall }: WorldMapSight): number => Math.min(MOST_GROWTH, Math.max(1, (WHOLE_SIGHT / tall) ** GROWTH));

export { signGrowth };
