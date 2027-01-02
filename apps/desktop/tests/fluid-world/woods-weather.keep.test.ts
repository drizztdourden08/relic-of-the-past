/* @layer test @kind test */
import { expect, it } from 'vitest';
import { nextWeather } from '../../../../packages/game-core/src/hd-weather/weather-now/next-weather';
import { ALL_PARTS, NO_WEATHER, WOODS_MIST } from '../../../../packages/game-core/src/hd-weather/weather-now/weather-now.constants';
import type { CoreWeather, WeatherKind } from '../../../../packages/game-core/src/hd-weather/core-weather';
import { CALM_AIR } from '../../../../packages/game-core/src/hd-weather/wind';
import { NO_FLAME } from '../../../../packages/game-core/src/shadow-casting/flame-sway';

it.each([null, 'mist', 'canopy'] as const)('fades forest weather with native overlay %s', { tags: ['standard'] }, (kind) => {
  const hidden = new Set<WeatherKind>(kind ? [kind] : []);
  const core: CoreWeather = {
    area: 0, around: 0, place: 'open', hidden, stage: 3, brightness: 1, clock: 0, link: [95, 1000],
    hasLamp: false, colors: 1, hasOwnBed: false, hasStoryWeather: false, isCovered: false, pedestal: { step: 0, hasSword: false },
  };
  for (const canopy of [false, true]) for (const mist of [false, true]) {
    let state = NO_WEATHER;
    const advance = (area: number) => {
      state = nextWeather(state, { ...core, area, around: area, hidden: area === 0 ? hidden : new Set() }, {
        time: state.time + 16, isGentle: false, hour: 11, chance: 'off', cold: 0,
        parts: { ...ALL_PARTS, mist, canopy }, air: CALM_AIR, flame: NO_FLAME,
      });
    };
    advance(0);
    if (canopy) expect(state.canopy).toBeGreaterThan(0);
    expect(state.canopy).toBeLessThan(1);
    for (let frame = 0; frame < 60; frame++) advance(0);
    expect(state.canopy).toBe(canopy ? 1 : 0);
    expect(state.mist).toBe(mist ? WOODS_MIST : 0);
    for (let frame = 0; frame < 60; frame++) advance(0x10);
    expect(state.canopy).toBe(0);
    expect(state.mist).toBe(0);
  }
});
