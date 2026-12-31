/* @layer bridge-wasm @kind logic */
import type { AirPass, MakePass } from '../../shadow-casting/doors/doors.type';
import { createProgram, onNeed } from '../../webgl/gl-helpers';
import { keepToBox } from '../../webgl/keep-to-box';
import { PETAL_GLOW_FRAG } from './petal-glow-frag';
import { PETAL_GLOW_VERT } from './petal-glow-vert';
import { POINT_PARTS } from './petal-glow.constants';
import { petalOffer } from './petal-offer';
import { shiningPetals } from './shining-petals';

const makePetalAir: MakePass<AirPass> = (gl) => {
  const program = createProgram(gl, PETAL_GLOW_VERT, PETAL_GLOW_FRAG, 'Petal glow');
  if (!program) return null;
  const find = shiningPetals(), buffer = gl.createBuffer(), vertices = gl.createVertexArray(), at = (name: string): WebGLUniformLocation | null => gl.getUniformLocation(program, name);
  const known = onNeed(() => ({ frame: at('u_frame'), zoom: at('u_zoom'), seconds: at('u_seconds'), night: at('u_night'), mask: at('u_mask') }));
  gl.bindVertexArray(vertices);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, POINT_PARTS, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);
  return {
    isNeeded: ({ clock, time }) => clock.night > 0 && petalOffer.at(time) !== null,
    draw: ({ clock: { night }, time, view, mask, drawnBox }) => {
      const offer = petalOffer.at(time), { points, count } = offer ? find(offer) : { points: null, count: 0 };
      if (!points || count === 0) return;
      const places = known.get();
      gl.useProgram(program);
      gl.bindVertexArray(vertices);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, points.subarray(0, count * POINT_PARTS), gl.DYNAMIC_DRAW);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, mask);
      gl.uniform1i(places.mask, 0);
      gl.uniform2f(places.frame, view.width, view.height);
      gl.uniform1f(places.zoom, gl.drawingBufferWidth / view.width);
      gl.uniform1f(places.seconds, time / 1000);
      gl.uniform1f(places.night, night);
      keepToBox(gl, drawnBox, { height: view.height, scale: gl.drawingBufferWidth / view.width });
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.drawArrays(gl.POINTS, 0, count);
      gl.disable(gl.BLEND);
      gl.disable(gl.SCISSOR_TEST);
      gl.bindVertexArray(null);
    },
    dispose: () => {
      gl.deleteBuffer(buffer);
      gl.deleteVertexArray(vertices);
      gl.deleteProgram(program);
    },
  };
};

export { makePetalAir };
