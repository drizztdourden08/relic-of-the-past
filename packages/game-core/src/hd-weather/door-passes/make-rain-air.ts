/* @layer bridge-wasm @kind logic */
import type { AirPass, MakePass } from '../../shadow-casting/doors/doors.type';
import { createPass } from '../../shadow-casting/gl-passes';
import { createGroundTexture } from '../rain-ground';
import { rainFrag } from '../weather-gl';
import { weatherNow } from '../weather-now';
import { groundInputs, rainVectors } from '../weather-renderer';
import { worldOf } from './world-of';

const makeRainAir: MakePass<AirPass> = (gl, quad) => {
  const pass = createPass(gl, quad, rainFrag(true)), ground = createGroundTexture(gl);
  if (!pass) return null;
  return {
    isNeeded: ({ time }) => weatherNow.at(time).rain > 0,
    draw: (inputs) => {
      const { view, time, strength, picture, mask, lit, quality } = inputs, state = weatherNow.at(time);
      const { box, floats, vectors } = rainVectors(state, worldOf(inputs), view), below = groundInputs(ground, state);
      const target = { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight };
      const shown = inputs.places.at(-1);
      if (!shown) return;
      weatherNow.markLit(time, strength);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      pass.run({
        target, box, isFlipped: true,
        vectors: { ...vectors, ...below.vectors, u_area: [shown.place.left, shown.place.top], u_size: [shown.scene.width, shown.scene.height] },
        textures: { u_picture: picture, u_mask: mask, u_lit: lit, u_surface: shown.slot.textures.surface, ...below.textures },
        floats: { ...floats, ...below.floats, u_zoom: target.width / view.width, u_share: strength, u_eaves: quality === 'high' ? 1 : 0 },
      });
      gl.disable(gl.BLEND);
    },
    dispose: () => {
      ground.dispose();
      pass.dispose();
    },
  };
};

export { makeRainAir };
