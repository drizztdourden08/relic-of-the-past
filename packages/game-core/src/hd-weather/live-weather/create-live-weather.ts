/* @layer bridge-wasm @kind logic */
import { flashOf, NEW_STORM, NO_FLASH } from '../storm';
import type { WeatherRenderer } from '../weather-renderer';
import { STILL } from '../wind';
import { carriedLamp } from './carried-lamp';
import { DARK_WORLD_BIT } from './live-weather.constants';
import type { LiveWeather, LiveWeatherFrame, WeatherState } from './live-weather.type';
import { nextWeather } from './next-weather';

const createLiveWeather = (renderer: WeatherRenderer): LiveWeather => {
  const now: { state: WeatherState; isShown: boolean } = {
    state: { rain: 0, wind: STILL, storm: NEW_STORM, lastTime: 0, area: -1 }, isShown: false,
  };

  const hide = (): void => {
    if (now.isShown) renderer.clear();
    now.isShown = false;
  };

  const show = (frame: LiveWeatherFrame): void => {
    const { core, view, time, isGentle } = frame;
    const { rain, storm, wind } = now.state;
    renderer.render({
      ...view, time, rain, wind, dark: rain, open: core.brightness,
      flash: core.hidden.has('rain') ? flashOf(storm, isGentle) : NO_FLASH,
      lamp: carriedLamp(frame),
      isDarkWorld: (core.area & DARK_WORLD_BIT) !== 0,
    });
    now.isShown = true;
  };

  return {
    rest: () => {
      now.state = { ...now.state, rain: 0 };
      hide();
    },
    draw: (frame) => {
      now.state = nextWeather(now.state, frame);
      const isWanted = now.state.rain > 0 && frame.core.area >= 0;
      if (isWanted) show(frame);
      else hide();
      return isWanted;
    },
  };
};

export { createLiveWeather };
