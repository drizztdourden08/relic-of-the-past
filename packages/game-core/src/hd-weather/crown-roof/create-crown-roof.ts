/* @layer bridge-wasm @kind logic */
import { createPass, fitLayer } from '../../shadow-casting/gl-passes';
import type { Layer } from '../../shadow-casting/gl-passes';
import { destroyFBO } from '../../webgl/gl-helpers';
import { CROWN_ROOF_FRAG, laidOverFrag } from '../weather-gl';
import { rainVectors } from '../weather-renderer/rain-vectors';
import type { CrownRoof } from './crown-roof.type';

const createCrownRoof = (gl: WebGL2RenderingContext, quad: WebGLBuffer, lit: 'linear' | 'rooted'): CrownRoof | null => {
  const roof = createPass(gl, quad, CROWN_ROOF_FRAG), over = createPass(gl, quad, laidOverFrag(lit));
  let layer: Layer | null = null;
  if (!roof || !over) return null;
  return {
    draw: (state, { share, mask, lit: light, ...air }) => {
      const { size: { width, height } } = air, { box, floats, vectors } = rainVectors(state, air), target = layer = fitLayer(gl, layer, width, height);
      roof.run({ target, box, textures: { u_mask: mask }, floats: { ...floats, u_canopy: state.canopy }, vectors });
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      over.run({
        target: { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight }, box, isFlipped: true,
        textures: { u_over: target.texture, u_lit: light, u_mask: mask }, floats: { u_share: share }, vectors: { u_frame: vectors.u_frame },
      });
      gl.disable(gl.BLEND);
    },
    dispose: () => {
      roof.dispose();
      over.dispose();
      if (layer?.framebuffer) destroyFBO(gl, { framebuffer: layer.framebuffer, texture: layer.texture });
    },
  };
};

export { createCrownRoof };
