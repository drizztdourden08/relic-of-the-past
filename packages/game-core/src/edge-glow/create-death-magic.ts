/* @layer bridge-wasm @kind logic */
import { createProgram, createTexture, drawQuad } from '../webgl/gl-helpers';
import { DEATH_MAGIC_FRAG } from './death-magic-frag';
import type { DeathMagicFrame } from './edge-glow.type';
import type { EdgeGlowPipeline, EdgeGlowState } from './edge-glow-programs.type';
import { FULLSCREEN_VERT } from './shaders';

const createDeathMagic = (pipe: EdgeGlowPipeline) => {
  const { gl, gameTexture, quadBuffer, draw } = pipe;
  let program: WebGLProgram | null = null;
  let fallen: WebGLTexture | null = null;
  let fallenLink: DeathMagicFrame | null = null;
  let tried = false;
  const uniforms = new Map<string, WebGLUniformLocation | null>();

  const uniform = (key: string) => {
    if (!uniforms.has(key) && program) uniforms.set(key, gl.getUniformLocation(program, key));
    return uniforms.get(key) ?? null;
  };

  const open = (): void => {
    if (tried) return;
    tried = true;
    program = createProgram(gl, FULLSCREEN_VERT, DEATH_MAGIC_FRAG, 'Death magic');
    if (!program) return;
    fallen = createTexture(gl, gl.NEAREST);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  };

  const render = (canvas: HTMLCanvasElement, state: EdgeGlowState, frame: DeathMagicFrame | null | undefined): boolean => {
    if (!frame) {
      fallenLink = null;
      return false;
    }
    open();
    if (!program || !fallen) return false;

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, state.width, state.height);
    gl.useProgram(program);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, gameTexture);
    gl.uniform1i(uniform('u_game'), 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, fallen);
    if (frame.capture) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
      fallenLink = frame;
    }
    gl.uniform1i(uniform('u_fallen'), 1);
    gl.uniform2f(uniform('u_size'), state.width, state.height);
    gl.uniform2f(uniform('u_link'), frame.linkX, frame.linkY);
    gl.uniform2f(uniform('u_fallenLink'), fallenLink?.linkX ?? 0, fallenLink?.linkY ?? 0);
    gl.uniform1f(uniform('u_hasFallen'), Number(fallenLink !== null));
    gl.uniform2f(uniform('u_frame'), frame.centerX, frame.centerY);
    gl.uniform1f(uniform('u_stage'), frame.stage);
    const menu = Number(frame.menu) * (frame.hosted ? 1 : 2);
    gl.uniform4f(uniform('u_state'), frame.time, frame.zoom, frame.strength, menu);
    drawQuad(gl, program, quadBuffer, draw);
    gl.activeTexture(gl.TEXTURE0);
    return true;
  };

  const dispose = (): void => {
    gl.deleteProgram(program);
    gl.deleteTexture(fallen);
  };

  return { render, dispose };
};

export { createDeathMagic };
