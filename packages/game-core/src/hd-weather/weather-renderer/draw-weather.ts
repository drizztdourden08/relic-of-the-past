/* @layer bridge-wasm @kind logic */
import { fitLayer } from '../../shadow-casting/gl-passes';
import { drawMist } from './draw-mist';
import { groundInputs } from './ground-inputs';
import { stormInputs } from './storm-inputs';
import { LIT_SHARE } from './weather-renderer.constants';
import type { WeatherFrame, WeatherGl } from './weather-renderer.type';

const drawWeather = (drawing: WeatherGl, frame: WeatherFrame): void => {
  const { gl, passes, picture, mask, blank } = drawing;
  const { box, floats, vectors } = stormInputs(frame);
  const { width, height } = frame.mask;
  const lit = drawing.lit = fitLayer(gl, drawing.lit, Math.round(width * LIT_SHARE), Math.round(height * LIT_SHARE));
  const screen = { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight };
  const shared = { box, vectors, floats: { ...floats, u_zoom: screen.width / width } };
  passes.light.run({ ...shared, target: lit, textures: { u_picture: picture, u_mask: mask, u_lit: blank } });
  const textures = { u_picture: picture, u_mask: mask, u_lit: lit.texture };
  passes.picture.run({ ...shared, target: screen, isFlipped: true, textures });
  drawMist(passes.mist, frame.state, { gl, world: frame.world, size: frame.mask, share: frame.share, mask, lit: lit.texture });
  if (frame.state.rain <= 0) return;
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const below = groundInputs(drawing.ground, frame.state);
  passes.rain.run({
    ...shared, target: screen, isFlipped: true, textures: { ...textures, ...below.textures },
    vectors: { ...vectors, ...below.vectors }, floats: { ...shared.floats, ...below.floats },
  });
  gl.disable(gl.BLEND);
};

export { drawWeather };
