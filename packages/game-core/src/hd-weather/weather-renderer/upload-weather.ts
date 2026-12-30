/* @layer bridge-wasm @kind logic */
import { changesPicture } from './changes-picture';
import type { WeatherFrame, WeatherGl } from './weather-renderer.type';

const uploadWeather = ({ gl, picture, mask }: WeatherGl, frame: WeatherFrame): void => {
  gl.activeTexture(gl.TEXTURE0);
  if (changesPicture(frame.state)) {
    gl.bindTexture(gl.TEXTURE_2D, picture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, frame.picture);
  }
  const { data, width, height } = frame.mask;
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.bindTexture(gl.TEXTURE_2D, mask);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8UI, width, height, 0, gl.RG_INTEGER, gl.UNSIGNED_BYTE, data);
};

export { uploadWeather };
