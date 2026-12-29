/* @layer bridge-wasm @kind logic */
import { colorOf } from './color-of';
import { DUST_COUNT } from './renderer.constants';
import type { LightFrame, Renderer } from './renderer.type';

const drawDust = ({ gl, dust, layers, scene }: Renderer, { mood, view, time, strength }: LightFrame): void => {
  const amount = mood.air.dust * strength;
  if (amount <= 0 || !layers.light || !scene) return;
  const { program, seeds, place, at } = dust;
  gl.useProgram(program);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, layers.light.texture);
  gl.uniform1i(at('u_light'), 0);
  gl.uniform2f(at('u_view'), view.left, view.top);
  gl.uniform2f(at('u_frame'), view.width, view.height);
  gl.uniform2f(at('u_size'), scene.width, scene.height);
  gl.uniform1f(at('u_time'), time / 1000);
  gl.uniform1f(at('u_amount'), amount);
  gl.uniform1f(at('u_pixel'), gl.drawingBufferWidth / view.width);
  gl.uniform3fv(at('u_color'), colorOf(mood.sun.color, 1));
  gl.bindBuffer(gl.ARRAY_BUFFER, seeds);
  gl.enableVertexAttribArray(place);
  gl.vertexAttribPointer(place, 1, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  gl.drawArrays(gl.POINTS, 0, DUST_COUNT);
  gl.disable(gl.BLEND);
  gl.disableVertexAttribArray(place);
};

export { drawDust };
