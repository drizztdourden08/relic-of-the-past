/* @layer bridge-wasm @kind logic */
import { carriedLamp } from './carried-lamp';
import { rainVectors } from './rain-vectors';
import { CANOPY_SHADE, DARK_WORLD_NIGHT, GLOOM_COLOR, LAMP_COLOR, LAMP_REACH, NIGHT_COLOR, THICKNESS } from './weather-renderer.constants';
import type { WeatherFrame } from './weather-renderer.type';

const stormInputs = ({ state, mask, share, ...air }: WeatherFrame) => {
  const { box, floats, vectors } = rainVectors(state, { ...air, size: mask });
  const [x, y, strength] = carriedLamp(state, air.world);
  return {
    box,
    floats: {
      ...floats, u_dark: state.dark, u_shine: state.dark, u_gloom: state.gloom,
      u_mist: state.mist, u_thick: state.isDarkWorld ? THICKNESS.dark : THICKNESS.light, u_share: share,
    },
    vectors: {
      ...vectors,
      u_flash: [state.flash.strength, 0, 0, state.flash.side],
      u_night: state.isDarkWorld ? DARK_WORLD_NIGHT : NIGHT_COLOR,
      u_crownShade: CANOPY_SHADE,
      u_gloomColor: GLOOM_COLOR,
      u_lampColor: LAMP_COLOR,
      u_lamp: [x, y, LAMP_REACH, strength],
    },
  };
};

export { stormInputs };
