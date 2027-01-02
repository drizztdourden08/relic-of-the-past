/* @layer bridge-wasm @kind logic */
import { isPicturePartOn } from '@rotp/features';
import { gameTime } from '../game-time';
import { weatherNow } from '../hd-weather/weather-now';
import { liveSettingsNow } from '../live-settings/live-settings-now';
import { DEFAULT_SETTINGS } from '../settings';
import { PLAYED_MODULES } from '../shadow-casting/live-scene/live-scene.constants';
import { createWind } from './create-wind';
import { tellBushes } from './tell-bushes';
import type { WindAir, WindStep } from './wind-now.type';

const wind = createWind();

const windNow = {
  ...wind,
  step: ({ time, middle, mainModule }: WindStep): WindAir => {
    const settings = liveSettingsNow() ?? DEFAULT_SETTINGS, { rain, gloom } = weatherNow.latest();
    const hours = gameTime.tick({ time, dayMinutes: settings.lightDayMinutes, isPlaying: PLAYED_MODULES.has(mainModule) });
    const air = wind.next({ hours, time, middle, shower: Math.max(rain, gloom), seed: gameTime.seed(), isSteady: !isPicturePartOn(settings, 'wind') });
    weatherNow.setAir(air);
    tellBushes(air.strength);
    return air;
  },
};

export { windNow };
