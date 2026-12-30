/* @layer bridge-wasm @kind logic */
import { fitLayer } from '../../shadow-casting/gl-passes';
import { groveInputs } from '../grove';
import type { GrovePasses } from '../grove';
import { pictureBelow } from './picture-below';
import { rainVectors } from './rain-vectors';
import { LIT_SHARE } from './weather-renderer.constants';
import type { WeatherFrame, WeatherGl } from './weather-renderer.type';

const drawGrove = (drawing: WeatherGl, passes: GrovePasses, frame: WeatherFrame): void => {
  const { gl, picture, mask } = drawing, { state, share, mask: size, ...place } = frame;
  const beside = pictureBelow(drawing, frame), { air, look } = groveInputs(state, state.open);
  const { box, floats, vectors } = rainVectors(state, { ...place, size });
  const lit = drawing.lit = fitLayer(gl, drawing.lit, Math.round(size.width * LIT_SHARE), Math.round(size.height * LIT_SHARE));
  const screen = { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight };
  passes.air.run({ target: lit, box, textures: {}, floats: { ...floats, ...air.floats }, vectors: { ...vectors, ...air.vectors }, lists: air.lists });
  passes.look.run({
    target: screen, isFlipped: true, box, textures: { u_picture: picture, u_beside: beside, u_mask: mask, u_lit: lit.texture },
    floats: { ...floats, ...look.floats, u_share: share, u_zoom: screen.width / size.width }, vectors: { ...vectors, ...look.vectors },
  });
};

export { drawGrove };
