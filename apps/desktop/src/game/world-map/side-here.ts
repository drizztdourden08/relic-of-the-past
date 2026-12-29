/* @layer renderer-lib @kind logic */
import type { WorldMapSide } from '@rotp/game-core';
import { DARK_AREA } from './world-page.constants';

const sideHere = (area: number): WorldMapSide => (area < DARK_AREA ? 'light' : 'dark');

export { sideHere };
