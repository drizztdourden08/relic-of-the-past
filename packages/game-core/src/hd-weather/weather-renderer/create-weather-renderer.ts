/* @layer bridge-wasm @kind logic */
import { createLandEnd } from '../../land-end';
import { openCanvas } from '../../shadow-casting/gl-passes';
import { createTexture, destroyFBO } from '../../webgl/gl-helpers';
import { disposeGrove } from '../grove';
import { createCrownRoof } from '../crown-roof';
import { createGroundTexture } from '../rain-ground';
import { createWoodsTextures } from '../woods';
import { createWeatherPasses } from './create-weather-passes';
import { clearScreen } from './clear-screen';
import { changesPicture } from './changes-picture';
import { drawClouds } from './draw-clouds';
import { drawWeather } from './draw-weather';
import { uploadWeather } from './upload-weather';
import type { WeatherGl, WeatherRenderer } from './weather-renderer.type';

const disposeOf = ({ gl, quad, passes, crowns, grove, picture, mask, blank, ground, own, lit, whole, landEnd }: WeatherGl): void => {
  disposeGrove(grove.passes);
  ground.dispose();
  own.dispose();
  crowns.dispose();
  for (const pass of Object.values(passes)) pass.dispose();
  for (const texture of [picture, mask, blank]) gl.deleteTexture(texture);
  landEnd.dispose();
  for (const layer of [lit, whole]) if (layer?.framebuffer) destroyFBO(gl, { framebuffer: layer.framebuffer, texture: layer.texture });
  gl.deleteBuffer(quad);
};

const createWeatherRenderer = (canvas: HTMLCanvasElement): WeatherRenderer | null => {
  const opened = openCanvas(canvas);
  if (!opened) return null;
  const { gl, quad } = opened;
  const passes = createWeatherPasses(gl, quad), landEnd = createLandEnd(gl, quad), crowns = createCrownRoof(gl, quad, 'rooted');
  if (!passes || !landEnd || !crowns) return null;
  const drawing: WeatherGl = {
    gl, quad, passes, crowns, grove: { isAsked: false, passes: null }, picture: createTexture(gl), mask: createTexture(gl, gl.NEAREST), blank: createTexture(gl),
    ground: createGroundTexture(gl), own: createWoodsTextures(gl), lit: null, landEnd, whole: null,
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
