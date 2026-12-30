/* @layer renderer-components @kind constants */
import type { WeatherKind } from '@rotp/game-core';

const DRAWN_LAYERS: readonly WeatherKind[] = ['rain', 'mist', 'canopy'];
const WEATHER_USER = 'weather';
const LESS_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export { DRAWN_LAYERS, LESS_MOTION_QUERY, WEATHER_USER };
