/* @layer bridge-wasm @kind logic */
import { createProgram } from '../../webgl/gl-helpers';
import type { LeafLand } from '../leaf-land';
import { castFeet } from './cast-feet';
import { landTextures } from './land-textures';
import { leafFrag } from './leaf-frag';
import { BODY_PARTS } from './leaf-paint.constants';
import type { LandTextures, LeafFrame, LeafPass, LeafPatch } from './leaf-paint.type';
import { leafTones } from './leaf-tones';
import { LEAF_VERT } from './leaf-vert';

const createLeafPass = (gl: WebGL2RenderingContext): LeafPass | null => {
  const program = createProgram(gl, LEAF_VERT, leafFrag(), 'Leaves');
  if (!program) return null;
  const vertices = gl.createVertexArray(), buffers = [gl.createBuffer(), gl.createBuffer()], tones = leafTones(), known = new Map<LeafLand, LandTextures>();
  const place = (name: string): WebGLUniformLocation | null => gl.getUniformLocation(program, name);
  const names = ['u_view', 'u_frame', 'u_home', 'u_sun', 'u_isShade', 'u_lying', 'u_seconds', 'u_bright', 'u_tones', 'u_feet', 'u_windWay', 'u_windMiddle', 'u_windPhase', 'u_windSize', 'u_mask', 'u_foot', 'u_over'] as const;
  const at = Object.fromEntries(names.map((name) => [name, place(name)]));

  gl.bindVertexArray(vertices);
  buffers.forEach((buffer, index) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index, BODY_PARTS, gl.FLOAT, false, 0, 0);
  });
  gl.bindVertexArray(null);

  const forget = (kept: readonly LeafPatch[]): void => {
    for (const [land, { foot, over }] of known) {
      if (kept.some((patch) => patch.land === land)) continue;
      gl.deleteTexture(foot);
      gl.deleteTexture(over);
      known.delete(land);
    }
  };

  const bind = (textures: readonly (readonly [name: string, texture: WebGLTexture])[]): void => textures.forEach(([name, texture], unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.uniform1i(at[name] ?? null, unit);
  });

  const setFrame = ({ width, height, sun, lying, seconds, brightness, wind }: LeafFrame): void => {
    gl.uniform2f(at.u_frame ?? null, width, height);
    gl.uniform4f(at.u_sun ?? null, ...sun);
    gl.uniform1f(at.u_lying ?? null, lying);
    gl.uniform1f(at.u_seconds ?? null, seconds);
    gl.uniform1f(at.u_bright ?? null, brightness);
    gl.uniform3fv(at.u_tones ?? null, tones);
    gl.uniform2f(at.u_windWay ?? null, ...wind.u_windWay);
    gl.uniform2f(at.u_windMiddle ?? null, ...wind.u_windMiddle);
    gl.uniform3f(at.u_windPhase ?? null, ...wind.u_windPhase);
    gl.uniform3f(at.u_windSize ?? null, ...wind.u_windSize);
  };

  const drawPatch = ({ home, land, bodies }: LeafPatch, { left, top, mask, casts }: LeafFrame): void => {
    const own = known.get(land) ?? landTextures(gl, land), count = bodies.count();
    known.set(land, own);
    [bodies.places, bodies.looks].forEach((values, index) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers[index] ?? null);
      gl.bufferData(gl.ARRAY_BUFFER, values.subarray(0, count * BODY_PARTS), gl.DYNAMIC_DRAW);
    });
    bind([['u_mask', mask], ['u_foot', own.foot], ['u_over', own.over]]);
    gl.uniform2f(at.u_view ?? null, left - home[0], top - home[1]);
    gl.uniform2f(at.u_home ?? null, ...home);
    gl.uniform4fv(at.u_feet ?? null, castFeet(casts, top - home[1]));
    for (const isShade of [1, 0]) {
      gl.uniform1f(at.u_isShade ?? null, isShade);
      gl.drawArrays(gl.POINTS, 0, count);
    }
  };

  return {
    draw: (frame) => {
      forget(frame.patches);
      if (frame.patches.length === 0 || frame.lying <= 0) return;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, frame.width, frame.height);
      gl.useProgram(program);
      gl.bindVertexArray(vertices);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      setFrame(frame);
      for (const patch of frame.patches) drawPatch(patch, frame);
      gl.disable(gl.BLEND);
      gl.bindVertexArray(null);
    },
    dispose: () => {
      forget([]);
      buffers.forEach((buffer) => gl.deleteBuffer(buffer));
      gl.deleteVertexArray(vertices);
      gl.deleteProgram(program);
    },
  };
};

export { createLeafPass };
