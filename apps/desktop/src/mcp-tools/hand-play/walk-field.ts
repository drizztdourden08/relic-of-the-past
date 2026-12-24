/* @layer renderer-app @kind logic */
import type { Point } from '@rotp/game-core';
import { screenField } from '@rotp/navigation';
import type { StandField } from '@rotp/navigation';
import type { LiveScreen } from './hand-play.type';

const walkField = ({ ground, probe }: LiveScreen, from: Point): StandField => screenField(ground, probe.firm, from);

export { walkField };
