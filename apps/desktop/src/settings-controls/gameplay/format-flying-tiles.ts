/* @layer renderer-app @kind logic */
import { textOf } from '@app/shell/text-bridge';
import type { FlyingTilesChoice } from '@rotp/features';
import { FLYING_TILES_NAMES } from './flying-tiles.constants';

const isChoice = (value: unknown): value is FlyingTilesChoice => typeof value === 'string' && value in FLYING_TILES_NAMES;

const formatFlyingTiles = (value: unknown): string =>
  (Array.isArray(value) ? value : [value ?? 'original'])
    .filter(isChoice)
    .map((choice) => textOf(FLYING_TILES_NAMES[choice]))
    .join(', ');

export { formatFlyingTiles };
