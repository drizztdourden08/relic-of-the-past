/* @layer renderer-app @kind logic */
import type { Point } from '@rotp/game-core';
import { screenField } from '@rotp/navigation';
import type { StandField } from '@rotp/navigation';
import type { LiveScreen } from './hand-play.type';

// Firm spots only: a route over a stair or warp tile could load another screen.
const walkField = ({ ground, probe }: LiveScreen, from: Point): StandField => screenField(ground, probe.firm, from);

export { walkField };
