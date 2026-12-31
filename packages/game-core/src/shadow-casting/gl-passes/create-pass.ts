/* @layer bridge-wasm @kind logic */
import { createProgram, drawQuad } from '../../webgl/gl-helpers';
import { isProgramReady } from '../../webgl/program-build';
import type { GlPass, PassRun } from './gl-pass.type';
import { PASS_LABEL } from './gl-passes.constants';
import { QUAD_VERT } from './quad-vert';
import { setUniforms } from './set-uniforms';

const createPass = (gl: WebGL2RenderingContext, quad: WebGLBuffer, frag: string): GlPass | null => {
  const program = createProgram(gl, QUAD_VERT, frag, PASS_LABEL);
  if (!program) return null;
  const known = new Map<string, WebGLUniformLocation | null>();
  const place = (name: string): WebGLUniformLocation | null => {
    const found = known.get(name);
    if (found !== undefined) return found;
    const location = gl.getUniformLocation(program, name);
    known.set(name, location);
    return location;
  };
  const run = (options: PassRun): void => {
    if (!isProgramReady(program)) return;
    const { target, box, isFlipped = false, scissor, textures } = options;
    gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer);
    gl.viewport(0, 0, target.width, target.height);
    gl.useProgram(program);
    for (const [unit, [name, texture]] of Object.entries(textures).entries()) {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(place(name), unit);
    }
    gl.uniform4f(place('u_box'), ...box);
    gl.uniform1f(place('u_flip'), isFlipped ? 1 : 0);
    setUniforms(gl, place, options);
    if (scissor) {
      gl.enable(gl.SCISSOR_TEST);
      gl.scissor(...scissor);
    }
    drawQuad(gl, program, quad);
    if (scissor) gl.disable(gl.SCISSOR_TEST);
  };
  return { run, dispose: () => gl.deleteProgram(program) };
};

export { createPass };
