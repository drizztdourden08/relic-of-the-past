/* @layer bridge-wasm @kind logic */
import { isPastShown } from '../../land-end';
import { fitLayer } from '../../shadow-casting/gl-passes';
import type { WeatherFrame, WeatherGl } from './weather-renderer.type';

const pictureBelow = (drawing: WeatherGl, { mask: size, world, drawnBox, goesOn }: WeatherFrame): WebGLTexture => {
  const { gl, picture, mask, landEnd } = drawing;
  if (!goesOn || !isPastShown({ drawnBox, size })) return picture;
  const whole = drawing.whole = fitLayer(gl, drawing.whole, gl.drawingBufferWidth, gl.drawingBufferHeight);
  landEnd.draw({ picture, mask, size, world, drawnBox, target: whole });
  return whole.texture;
};

export { pictureBelow };
