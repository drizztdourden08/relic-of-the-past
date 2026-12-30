/* @layer bridge-wasm @kind logic */
import { uploadMask } from '../../shadow-casting/gl-passes';
import { changesPicture } from './changes-picture';
import type { WeatherFrame, WeatherGl } from './weather-renderer.type';

const uploadWeather = ({ gl, picture, mask }: WeatherGl, frame: WeatherFrame): void => {
  gl.activeTexture(gl.TEXTURE0);
  uploadMask(gl, mask, frame.mask);
  if (!changesPicture(frame.state)) return;
  gl.bindTexture(gl.TEXTURE_2D, picture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, frame.picture);
};

export { uploadWeather };
