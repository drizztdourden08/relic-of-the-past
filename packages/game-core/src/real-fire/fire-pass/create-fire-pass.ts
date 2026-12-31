/* @layer bridge-wasm @kind logic */
import { createProgram } from '../../webgl/gl-helpers';
import type { FlameNow } from '../../shadow-casting/flame-sway';
import { FULL_SET, setCounts, SMALL_SET } from '../pieces';
import { createFireCorners } from './create-fire-corners';
import type { FireDraw, FirePass } from './create-fire-pass.type';
import { FIRE_FRAG } from './fire-frag';
import { fireList } from './fire-list';
import { CALM_PACE, CORNERS, FIRE_FLOATS, PASS_LABEL, STEPS_PER_SECOND } from './fire-pass.constants';
import { FIRE_VERT } from './fire-vert';
import { piecesTexture } from './pieces-texture';
import { seenFires } from './seen-fires';

const paceOf = ({ amount }: FlameNow): number => (amount > 0 && amount < 1 ? CALM_PACE : 1);

const timeOf = ({ flame, isModern }: FireDraw): number => {
  const seconds = flame.time * paceOf(flame);
  return isModern ? seconds : Math.floor(seconds * STEPS_PER_SECOND) / STEPS_PER_SECOND;
};

const createFirePass = (gl: WebGL2RenderingContext): FirePass | null => {
  const program = createProgram(gl, FIRE_VERT, FIRE_FRAG, PASS_LABEL);
  if (!program) return null;
  const { list, corners, shape } = createFireCorners(gl, program);
  const places = new Map<string, WebGLUniformLocation | null>();
  const place = (name: string): WebGLUniformLocation | null => {
    if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name));
    return places.get(name) ?? null;
  };

  const living = piecesTexture(gl);

  const fill = ({ picture, mask, casts, corner: from, view, drawn, strength, isIris, isModern, isSimple }: FireDraw, time: number): void => {
    for (const [unit, [name, texture]] of ([['u_picture', picture], ['u_mask', mask], ['u_pieces', living.texture]] as const).entries()) {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(place(name), unit);
    }
    gl.uniform4fv(place('u_cast'), casts);
    gl.uniform2f(place('u_view'), ...from);
    gl.uniform2f(place('u_frame'), view.width, view.height);
    gl.uniform4f(place('u_drawn'), ...drawn);
    gl.uniform1f(place('u_time'), time);
    gl.uniform1f(place('u_modern'), isModern ? 1 : 0);
    gl.uniform1f(place('u_simple'), isSimple ? 1 : 0);
    const { pieces, sparks } = setCounts(isSimple ? SMALL_SET : FULL_SET);
    gl.uniform2i(place('u_counts'), pieces, sparks);
    gl.uniform1f(place('u_iris'), isIris ? 1 : 0);
    gl.uniform1f(place('u_strength'), strength);
  };

  return {
    draw: (draw) => {
      const time = timeOf(draw), set = draw.isSimple ? SMALL_SET : FULL_SET, made = fireList(seenFires(draw), draw.flame, { air: draw.air, time, set });
      if (made.rows.length === 0) return;
      living.fill(made, setCounts(set).texels);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.useProgram(program);
      fill(draw, time);
      gl.bindVertexArray(shape);
      gl.bindBuffer(gl.ARRAY_BUFFER, list);
      gl.bufferData(gl.ARRAY_BUFFER, made.rows, gl.DYNAMIC_DRAW);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, CORNERS, made.rows.length / FIRE_FLOATS);
      gl.disable(gl.BLEND);
      gl.bindVertexArray(null);
    },
    dispose: () => {
      gl.deleteProgram(program);
      gl.deleteTexture(living.texture);
      gl.deleteBuffer(list);
      gl.deleteBuffer(corners);
      gl.deleteVertexArray(shape);
    },
  };
};

export { createFirePass };
