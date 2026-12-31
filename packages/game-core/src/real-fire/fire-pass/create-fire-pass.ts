/* @layer bridge-wasm @kind logic */
import { createProgram } from '../../webgl/gl-helpers';
import type { FlameNow } from '../../shadow-casting/flame-sway';
import type { FireAir } from '../fire-air';
import type { BurningFire } from '../real-fire.type';
import { FIRE_FRAG } from './fire-frag';
import { fireList } from './fire-list';
import { CALM_PACE, CORNERS, CORNER_LIST, FIRE_FIELDS, FIRE_FLOATS, FLOAT_BYTES, PASS_LABEL, STEPS_PER_SECOND } from './fire-pass.constants';
import { FIRE_VERT } from './fire-vert';

interface FireDraw {
  fires: readonly BurningFire[];
  flame: FlameNow;
  picture: WebGLTexture;
  mask: WebGLTexture;
  casts: Float32Array;
  corner: readonly [left: number, top: number];
  view: { width: number; height: number };
  strength: number;
  air: FireAir;
}

interface FirePass {
  draw: (draw: FireDraw) => void;
  dispose: () => void;
}

const paceOf = ({ amount }: FlameNow): number => (amount > 0 && amount < 1 ? CALM_PACE : 1);

const createFirePass = (gl: WebGL2RenderingContext): FirePass | null => {
  const program = createProgram(gl, FIRE_VERT, FIRE_FRAG, PASS_LABEL);
  if (!program) return null;
  const list = gl.createBuffer(), corners = gl.createBuffer(), shape = gl.createVertexArray();
  const place = (name: string): WebGLUniformLocation | null => gl.getUniformLocation(program, name);
  gl.bindVertexArray(shape);
  gl.bindBuffer(gl.ARRAY_BUFFER, corners);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(CORNER_LIST), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'a_corner');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, list);
  for (const [at, [name, size]] of FIRE_FIELDS.entries()) {
    const field = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(field);
    gl.vertexAttribPointer(field, size, gl.FLOAT, false, FIRE_FLOATS * FLOAT_BYTES, at * 4 * FLOAT_BYTES);
    gl.vertexAttribDivisor(field, 1);
  }
  gl.bindVertexArray(null);

  const fill = ({ flame, picture, mask, casts, corner: from, view, strength, air }: FireDraw): void => {
    for (const [unit, [name, texture]] of ([['u_picture', picture], ['u_mask', mask]] as const).entries()) {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(place(name), unit);
    }
    gl.uniform4fv(place('u_cast'), casts);
    gl.uniform2f(place('u_view'), ...from);
    gl.uniform2f(place('u_frame'), view.width, view.height);
    gl.uniform1f(place('u_time'), Math.floor(flame.time * paceOf(flame) * STEPS_PER_SECOND) / STEPS_PER_SECOND);
    gl.uniform1f(place('u_strength'), strength);
    gl.uniform2fv(place('u_trail'), air.trail);
    gl.uniform1f(place('u_lean'), air.lean);
    gl.uniform1f(place('u_tall'), air.tall);
  };

  return {
    draw: (draw) => {
      const data = fireList(draw.fires, draw.flame);
      if (data.length === 0) return;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.useProgram(program);
      fill(draw);
      gl.bindVertexArray(shape);
      gl.bindBuffer(gl.ARRAY_BUFFER, list);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, CORNERS, data.length / FIRE_FLOATS);
      gl.disable(gl.BLEND);
      gl.bindVertexArray(null);
    },
    dispose: () => {
      gl.deleteProgram(program);
      gl.deleteBuffer(list);
      gl.deleteBuffer(corners);
      gl.deleteVertexArray(shape);
    },
  };
};

export { createFirePass };
export type { FirePass };
