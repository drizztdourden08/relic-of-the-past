/* @layer bridge-wasm @kind logic */
import { castFeet } from './cast-feet';
import { BODY_PARTS } from './leaf-paint.constants';
import type { LandTextures, LeafFrame, LeafPatch, LeafProgram } from './leaf-paint.type';

const drawLeafPatch = ({ gl, at, buffers }: LeafProgram, { home, bodies }: LeafPatch, { foot, over }: LandTextures, { left, top, mask, casts }: LeafFrame): void => {
  const count = bodies.count(), textures = [['u_mask', mask], ['u_foot', foot], ['u_over', over]] as const;
  [bodies.places, bodies.looks].forEach((values, index) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffers[index] ?? null);
    gl.bufferData(gl.ARRAY_BUFFER, values.subarray(0, count * BODY_PARTS), gl.DYNAMIC_DRAW);
  });
  textures.forEach(([name, texture], unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.uniform1i(at(name), unit);
  });
  gl.uniform2f(at('u_view'), left - home[0], top - home[1]);
  gl.uniform2f(at('u_home'), ...home);
  gl.uniform4fv(at('u_feet'), castFeet(casts, top - home[1]));
  for (const isShade of [1, 0]) {
    gl.uniform1f(at('u_isShade'), isShade);
    gl.drawArrays(gl.POINTS, 0, count);
  }
};

export { drawLeafPatch };
