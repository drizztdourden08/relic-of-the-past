/* @layer bridge-wasm @kind logic */
import { createProgram, onNeed } from '../../webgl/gl-helpers';
import type { FlameNow } from '../../shadow-casting/flame-sway';
import { createFireCorners } from './create-fire-corners';
import type { FireDraw, FirePass } from './create-fire-pass.type';
import { FIRE_FRAG } from './fire-frag';
import { fireList } from './fire-list';
import { CALM_PACE, CORNERS, FIRE_FLOATS, PASS_LABEL, STEPS_PER_SECOND } from './fire-pass.constants';
import { FIRE_VERT } from './fire-vert';

const paceOf = ({ amount }: FlameNow): number => (amount > 0 && amount < 1 ? CALM_PACE : 1);

const createFirePass = (gl: WebGL2RenderingContext): FirePass | null => {
  const program = createProgram(gl, FIRE_VERT, FIRE_FRAG, PASS_LABEL);
  if (!program) return null;
  const lines = onNeed(() => createFireCorners(gl, program));
  const place = (name: string): WebGLUniformLocation | null => gl.getUniformLocation(program, name);

  const fill = ({ flame, picture, mask, casts, corner: from, view, drawn, strength, air, isModern }: FireDraw): void => {
    for (const [unit, [name, texture]] of ([['u_picture', picture], ['u_mask', mask]] as const).entries()) {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(place(name), unit);
    }
    gl.uniform4fv(place('u_cast'), casts);
    gl.uniform2f(place('u_view'), ...from);
    gl.uniform2f(place('u_frame'), view.width, view.height);
    gl.uniform4f(place('u_drawn'), ...drawn);
    const seconds = flame.time * paceOf(flame);
    gl.uniform1f(place('u_time'), isModern ? seconds : Math.floor(seconds * STEPS_PER_SECOND) / STEPS_PER_SECOND);
    gl.uniform1f(place('u_modern'), isModern ? 1 : 0);
    gl.uniform1f(place('u_strength'), strength);
    gl.uniform2fv(place('u_trail'), air.trail);
    gl.uniform1f(place('u_lean'), air.lean);
    gl.uniform1f(place('u_tall'), air.tall);
  };

  return {
    draw: (draw) => {
      const data = fireList(draw.fires, draw.flame);
      if (data.length === 0) return;
      const { list, shape } = lines.get();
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
      const made = lines.known();
      gl.deleteProgram(program);
      if (!made) return;
      gl.deleteBuffer(made.list);
      gl.deleteBuffer(made.corners);
      gl.deleteVertexArray(made.shape);
    },
  };
};

export { createFirePass };
