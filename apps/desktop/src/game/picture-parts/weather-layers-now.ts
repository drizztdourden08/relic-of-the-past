/* @layer renderer-lib @kind logic */
import type { WeatherKind } from '@rotp/game-core';
import { partIsOn } from './part-is-on';
import { LAYER_PARTS } from './weather-layers.constants';

const weatherLayersNow = (): WeatherKind[] => LAYER_PARTS.filter(([, part]) => partIsOn(part)).map(([kind]) => kind);

export { weatherLayersNow };
