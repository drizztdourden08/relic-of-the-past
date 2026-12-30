/* @layer bridge-wasm @kind logic */
import type { AirPass, MakePass } from '../../shadow-casting/doors/doors.type';
import { createPass } from '../../shadow-casting/gl-passes';
import { snowNow } from '../snow-now';
import { SNOW_AIR_FRAG } from './snow-air-frag';

const EMBER = { day: 0.25, night: 0.75 } as const;
const TIME_ROUND = 3600;

const makeSnowAir: MakePass<AirPass> = (gl, quad) => {
  const pass = createPass(gl, quad, SNOW_AIR_FRAG);
  if (!pass) return null;
  return {
    isNeeded: ({ time }) => (snowNow.at(time)?.amount ?? 0) > 0,
    draw: ({ places, view: { width, height }, picture, mask, lit, clock: { night }, time, strength }) => {
      const place = places.at(-1)?.place, state = snowNow.at(time);
      if (!place || !state) return;
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      pass.run({
        target: { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight }, box: [0, 0, width, height], isFlipped: true,
        textures: { u_picture: picture, u_mask: mask, u_lit: lit },
        floats: { u_time: (time / 1000) % TIME_ROUND, u_sun: (1 - night) * Math.max(0, 1 - state.fall), u_ember: EMBER.day + EMBER.night * night, u_strength: strength },
        vectors: { u_frame: [width, height], u_world: [place.left + place.home[0], place.top + place.home[1]] },
      });
      gl.disable(gl.BLEND);
    },
    dispose: pass.dispose,
  };
};

export { makeSnowAir };
