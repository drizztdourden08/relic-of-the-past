/* @layer bridge-wasm @kind logic */
import { DARK_WORLD_NIGHT, LAMP_COLOR, LAMP_REACH, NIGHT_COLOR, TIME_ROUND_MS } from './weather-renderer.constants';
import type { WeatherFrame } from './weather-renderer.type';

const weatherInputs = (frame: WeatherFrame) => {
  const { flash, lamp, mask, wind } = frame;
  return {
    box: [0, 0, mask.width, mask.height] as const,
    floats: { u_time: (frame.time % TIME_ROUND_MS) / 1000, u_rain: frame.rain, u_open: frame.open, u_dark: frame.dark, u_shine: frame.rain },
    vectors: {
      u_frame: [mask.width, mask.height], u_world: frame.world, u_push: wind.push, u_drift: wind.drift,
      u_flash: [flash.strength, 0, 0, flash.side],
      u_night: frame.isDarkWorld ? DARK_WORLD_NIGHT : NIGHT_COLOR,
      u_lampColor: LAMP_COLOR,
      u_lamp: [lamp?.x ?? 0, lamp?.y ?? 0, LAMP_REACH, lamp?.strength ?? 0],
    },
  };
};

export { weatherInputs };
