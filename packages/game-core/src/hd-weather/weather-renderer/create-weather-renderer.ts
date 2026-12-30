/* @layer bridge-wasm @kind logic */
import { QUAD_STRIP } from '../../shadow-casting/gl-passes';
import { createTexture, destroyFBO } from '../../webgl/gl-helpers';
import { createWeatherPasses } from './create-weather-passes';
import { clearScreen } from './clear-screen';
import { changesPicture } from './changes-picture';
import { drawClouds } from './draw-clouds';
import { drawWeather } from './draw-weather';
import { uploadWeather } from './upload-weather';
import type { WeatherGl, WeatherRenderer } from './weather-renderer.type';

const disposeOf = ({ gl, quad, passes, picture, mask, blank, lit }: WeatherGl): void => {
  for (const pass of Object.values(passes)) pass.dispose();
  for (const texture of [picture, mask, blank]) gl.deleteTexture(texture);
  if (lit?.framebuffer) destroyFBO(gl, { framebuffer: lit.framebuffer, texture: lit.texture });
  gl.deleteBuffer(quad);
};

const createWeatherRenderer = (canvas: HTMLCanvasElement): WeatherRenderer | null => {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, preserveDrawingBuffer: false });
  if (!gl) return null;
  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(QUAD_STRIP), gl.STATIC_DRAW);
  const passes = createWeatherPasses(gl, quad);
  if (!passes) return null;
  const drawing: WeatherGl = {
    gl, quad, passes, picture: createTexture(gl), mask: createTexture(gl, gl.NEAREST), blank: createTexture(gl), lit: null,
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
