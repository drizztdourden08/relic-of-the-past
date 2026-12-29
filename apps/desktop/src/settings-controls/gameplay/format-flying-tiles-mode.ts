/* @layer renderer-app @kind logic */
import { textOf } from '@app/shell/text-bridge';
import type { FlyingTilesMode } from '@rotp/features';
import { FLYING_TILES_MODE_NAMES } from './flying-tiles.constants';

const isMode = (value: unknown): value is FlyingTilesMode => typeof value === 'string' && value in FLYING_TILES_MODE_NAMES;

const formatFlyingTilesMode = (value: unknown): string => textOf(FLYING_TILES_MODE_NAMES[isMode(value) ? value : 'vanilla']);

export { formatFlyingTilesMode };
