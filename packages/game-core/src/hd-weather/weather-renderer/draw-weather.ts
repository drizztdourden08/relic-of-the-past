/* @layer bridge-wasm @kind logic */
import { fitLayer } from '../../shadow-casting/gl-passes';
import { drawGrove } from './draw-grove';
import { drawMist } from './draw-mist';
import { groundInputs } from './ground-inputs';
import { grovePassesFor } from './grove-passes-for';
import { pictureBelow } from './picture-below';
import { stormInputs } from './storm-inputs';
import { standingInputs } from './standing-inputs';
import { wetInputsOf } from './wet-inputs-of';
import { LIT_SHARE } from './weather-renderer.constants';
import type { WeatherFrame, WeatherGl } from './weather-renderer.type';

const drawWeather = (drawing: WeatherGl, frame: WeatherFrame): void => {
  const grove = grovePassesFor(drawing, frame.state.area);
  if (frame.state.grove > 0 && grove) {
    drawGrove(drawing, grove, frame);
    return;
  }
  const { gl, passes, mask, blank, own } = drawing, { state, world, drawnBox, goesOn, shores, share, feet } = frame;
  const picture = pictureBelow(drawing, frame);
  const { box, floats, vectors } = stormInputs(frame);
  const { width, height } = frame.mask;
  const lit = drawing.lit = fitLayer(gl, drawing.lit, Math.round(width * LIT_SHARE), Math.round(height * LIT_SHARE));
  const screen = { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight };
  const below = groundInputs(drawing.ground, state), wet = wetInputsOf(state), standing = standingInputs(own, state, blank);
  const shared = { box, vectors: { ...vectors, ...below.vectors }, floats: { ...floats, ...below.floats, u_zoom: screen.width / width } };
  passes.light.run({
    ...shared, target: lit, vectors, textures: { u_picture: picture, u_mask: mask, u_lit: blank }, floats: { ...shared.floats, u_canopy: state.canopy },
  });
  const textures = { u_picture: picture, u_mask: mask, u_lit: lit.texture, ...below.textures };
  passes.picture.run({
    ...shared, target: screen, isFlipped: true, textures: { ...textures, ...standing.textures }, lists: wet.lists,
    vectors: { ...shared.vectors, ...wet.vectors, ...standing.vectors }, floats: { ...shared.floats, ...wet.floats },
  });
  drawMist(passes.mist, state, { gl, world, drawnBox, goesOn, shores, size: frame.mask, share, mask, lit: lit.texture, own, feet });
  if (state.canopy > 0) drawing.crowns.draw(state, { world, drawnBox, goesOn, shores, size: frame.mask, share, mask, lit: lit.texture });
  if (state.rain <= 0) return;
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  passes.rain.run({ ...shared, target: screen, isFlipped: true, textures });
  gl.disable(gl.BLEND);
};

export { drawWeather };
