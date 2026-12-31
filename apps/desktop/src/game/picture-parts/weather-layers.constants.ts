/* @layer renderer-lib @kind constants */
import type { PicturePart } from '@rotp/features';
import type { WeatherKind } from '@rotp/game-core';

const LAYER_PARTS: readonly (readonly [WeatherKind, PicturePart])[] = [['rain', 'rain'], ['mist', 'fog'], ['canopy', 'treetops']];

export { LAYER_PARTS };
