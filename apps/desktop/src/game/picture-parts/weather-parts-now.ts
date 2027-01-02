/* @layer renderer-lib @kind logic */
import type { WeatherParts } from '@rotp/game-core';
import { partIsOn } from './part-is-on';

const weatherPartsNow = (): Omit<WeatherParts, 'showers'> => ({
  canopy: partIsOn('treetops'), mist: partIsOn('fog'),
  clouds: partIsOn('cloudShadows'), wetGround: partIsOn('wetGround'), lightning: partIsOn('lightning'), groveRays: partIsOn('groveRays'),
});

export { weatherPartsNow };
