/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import type { ShadowMood } from '../../shadow-casting-types';
import { colorOf } from './color-of';
import { drawnOf } from './drawn-of';
import { DUST_COUNT, DUST_DRIFT } from './renderer.constants';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, ShownPlace } from './renderer.type';

const ownDrift = (time: number): readonly [x: number, y: number] => [(DUST_DRIFT.x * time) / 1000, (DUST_DRIFT.y * time) / 1000];

const drawDust = ({ gl, dust, mask, picture }: Renderer, frame: LightFrame, { part, mood }: { part: ShownPlace; mood: ShadowMood }): void => {
  const { view, time, strength, drift = ownDrift(time) } = frame, { slot, scene, place: here } = part;
  const { light } = slot.layers;
  const amount = lightSwitches.airLight ? mood.air.dust * strength : 0;
  if (amount <= 0 || !light) return;
  const { program, seeds, at } = dust, place = dust.place();
  gl.useProgram(program);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, light.texture);
  gl.uniform1i(at('u_light'), 0);
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, mask);
  gl.uniform1i(at('u_mask'), 1);
  gl.activeTexture(gl.TEXTURE2);
  gl.bindTexture(gl.TEXTURE_2D, picture);
  gl.uniform1i(at('u_picture'), 2);
  gl.uniform1f(at('u_goesOn'), frame.goesOn ? 1 : 0);
  gl.uniform2f(at('u_view'), here.left, here.top);
  gl.uniform2f(at('u_home'), ...here.home);
  gl.uniform2f(at('u_frame'), view.width, view.height);
  gl.uniform4f(at('u_drawn'), ...drawnOf(frame));
  gl.uniform2f(at('u_size'), scene.width, scene.height);
  gl.uniform2f(at('u_drift'), ...drift);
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
