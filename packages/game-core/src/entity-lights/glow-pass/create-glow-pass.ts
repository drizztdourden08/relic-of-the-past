/* @layer bridge-wasm @kind logic */
import { createPass } from '../../shadow-casting/gl-passes';
import type { PassTarget } from '../../shadow-casting/gl-passes';
import type { SpriteGlow } from '../light-source';
import { glowLists } from './glow-lists';
import { GLOW_FRAG } from './glow-frag';

interface GlowRun {
  target: PassTarget;
  picture: WebGLTexture;
  mask: WebGLTexture;
  view: { width: number; height: number };
  time: number;
  glows: readonly SpriteGlow[];
}

interface GlowPass {
  draw: (run: GlowRun) => void;
  dispose: () => void;
}

const createGlowPass = (gl: WebGL2RenderingContext, quad: WebGLBuffer): GlowPass | null => {
  const pass = createPass(gl, quad, GLOW_FRAG);
  if (!pass) return null;
  return {
    draw: ({ target, picture, mask, view, time, glows }) => {
      if (glows.length === 0) return;
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      pass.run({
        target, isFlipped: target.framebuffer === null, box: [0, 0, view.width, view.height],
        textures: { u_picture: picture, u_mask: mask },
        floats: { u_time: time / 1000 },
        ints: { u_count: glows.length },
        vectors: { u_frame: [view.width, view.height] },
        lists: glowLists(glows),
      });
      gl.disable(gl.BLEND);
    },
    dispose: () => pass.dispose(),
  };
};

export { createGlowPass };
export type { GlowPass, GlowRun };
