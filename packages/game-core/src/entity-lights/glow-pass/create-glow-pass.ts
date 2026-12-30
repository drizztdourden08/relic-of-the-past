/* @layer bridge-wasm @kind logic */
import type { GlowPass } from '../../shadow-casting/doors/doors.type';
import { createPass } from '../../shadow-casting/gl-passes/create-pass';
import { glowLists } from './glow-lists';
import { GLOW_FRAG } from './glow-frag';

const createGlowPass = (gl: WebGL2RenderingContext, quad: WebGLBuffer): GlowPass | null => {
  const pass = createPass(gl, quad, GLOW_FRAG);
  if (!pass) return null;
  return {
    draw: ({ picture, mask, view, drawnBox, goesOn, time, strength }, glows) => {
      if (glows.length === 0) return;
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      pass.run({
        target: { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight }, isFlipped: true,
        box: [0, 0, view.width, view.height],
        textures: { u_picture: picture, u_mask: mask },
        floats: { u_time: time / 1000, u_strength: strength, u_goesOn: goesOn ? 1 : 0 },
        ints: { u_count: glows.length },
        vectors: { u_frame: [view.width, view.height], u_drawn: drawnBox },
        lists: glowLists(glows),
      });
      gl.disable(gl.BLEND);
    },
    dispose: () => pass.dispose(),
  };
};

export { createGlowPass };
