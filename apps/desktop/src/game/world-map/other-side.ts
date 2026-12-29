/* @layer renderer-lib @kind logic */
import type { WorldMapSide } from '@rotp/game-core';

const otherSide = (side: WorldMapSide): WorldMapSide => (side === 'light' ? 'dark' : 'light');

export { otherSide };
