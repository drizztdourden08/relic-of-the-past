/* @layer bridge-wasm @kind logic */
import { openCanvas } from '../../shadow-casting/gl-passes';
import { createTexture, destroyFBO } from '../../webgl/gl-helpers';
import { createGroundTexture } from '../rain-ground';
import { createWoodsTextures } from '../woods';
import { createWeatherPasses } from './create-weather-passes';
import { clearScreen } from './clear-screen';
import { changesPicture } from './changes-picture';
import { drawClouds } from './draw-clouds';
import { drawWeather } from './draw-weather';
import { uploadWeather } from './upload-weather';
import type { WeatherGl, WeatherRenderer } from './weather-renderer.type';

const disposeOf = ({ gl, quad, passes, picture, mask, blank, ground, own, lit }: WeatherGl): void => {
  ground.dispose();
  own.dispose();
  for (const pass of Object.values(passes)) pass.dispose();
  for (const texture of [picture, mask, blank]) gl.deleteTexture(texture);
  if (lit?.framebuffer) destroyFBO(gl, { framebuffer: lit.framebuffer, texture: lit.texture });
  gl.deleteBuffer(quad);
};

const createWeatherRenderer = (canvas: HTMLCanvasElement): WeatherRenderer | null => {
  const opened = openCanvas(canvas);
  if (!opened) return null;
  const { gl, quad } = opened;
  const passes = createWeatherPasses(gl, quad);
  if (!passes) return null;
  const drawing: WeatherGl = {
    gl, quad, passes, picture: createTexture(gl), mask: createTexture(gl, gl.NEAREST), blank: createTexture(gl),
    ground: createGroundTexture(gl), own: createWoodsTextures(gl), lit: null,
  };
  return {
    resize: (width, height) => {
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
    },
    render: (frame) => {
      if (gl.isContextLost()) return;
      uploadWeather(drawing, frame);
      clearScreen(gl);
      if (changesPicture(frame.state)) drawWeather(drawing, frame);
      drawClouds(drawing, frame);
    },
    dispose: () => disposeOf(drawing),
  };
};

export { createWeatherRenderer };
