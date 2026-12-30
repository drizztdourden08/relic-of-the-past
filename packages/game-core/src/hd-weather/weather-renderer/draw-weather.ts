/* @layer bridge-wasm @kind logic */
import { fitLayer } from '../../shadow-casting/gl-passes';
import { canopyInputs } from './canopy-inputs';
import { drawMist } from './draw-mist';
import { groundInputs } from './ground-inputs';
import { stormInputs } from './storm-inputs';
import { LIT_SHARE } from './weather-renderer.constants';
import type { WeatherFrame, WeatherGl } from './weather-renderer.type';

const drawWeather = (drawing: WeatherGl, frame: WeatherFrame): void => {
  const { gl, passes, picture, mask, blank, own } = drawing, { state, world, share, feet } = frame;
  const { box, floats, vectors } = stormInputs(frame);
  const { width, height } = frame.mask;
  const lit = drawing.lit = fitLayer(gl, drawing.lit, Math.round(width * LIT_SHARE), Math.round(height * LIT_SHARE));
  const screen = { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight };
  const canopy = canopyInputs(own, state), below = groundInputs(drawing.ground, state);
  const shared = { box, vectors: { ...vectors, ...below.vectors }, floats: { ...floats, ...below.floats, u_zoom: screen.width / width } };
  passes.light.run({
    ...shared, target: lit, textures: { u_picture: picture, u_mask: mask, u_lit: blank, ...canopy.textures },
    vectors: { ...vectors, ...canopy.vectors }, floats: { ...shared.floats, ...canopy.floats },
  });
  const textures = { u_picture: picture, u_mask: mask, u_lit: lit.texture, ...below.textures };
  passes.picture.run({ ...shared, target: screen, isFlipped: true, textures });
  drawMist(passes.mist, state, { gl, world, size: frame.mask, share, mask, lit: lit.texture, own, feet });
  if (state.rain <= 0) return;
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  passes.rain.run({ ...shared, target: screen, isFlipped: true, textures });
  gl.disable(gl.BLEND);
};

export { drawWeather };
