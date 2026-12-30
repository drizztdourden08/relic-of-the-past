/* @layer renderer-app @kind logic */
import type { DevCore, Point } from '@rotp/game-core';
import type { CheckRecord } from '@rotp/game-data';
import { shelfSprite } from './shelf-sprite';

const shelfPosition = (core: DevCore, check: CheckRecord): Point | null => shelfSprite(core, check)?.world ?? null;

export { shelfPosition };
