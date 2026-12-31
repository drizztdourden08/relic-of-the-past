/* @layer bridge-wasm @kind logic */
import { keepToBox } from '../../webgl/keep-to-box';
import type { LeafLand } from '../leaf-land';
import { drawLeafPatch } from './draw-leaf-patch';
import { landTextures } from './land-textures';
import type { LandTextures, LeafPass, LeafPatch } from './leaf-paint.type';
import { openLeafProgram } from './open-leaf-program';
import { setLeafFrame } from './set-leaf-frame';

const createLeafPass = (gl: WebGL2RenderingContext): LeafPass | null => {
  const leaves = openLeafProgram(gl), known = new Map<LeafLand, LandTextures>();
  if (!leaves) return null;

  const forget = (kept: readonly LeafPatch[]): void => {
    for (const [land, { foot, over }] of known) {
      if (kept.some((patch) => patch.land === land)) continue;
      gl.deleteTexture(foot);
      gl.deleteTexture(over);
      known.delete(land);
    }
  };

  const texturesOf = (land: LeafLand): LandTextures => {
    const textures = known.get(land) ?? landTextures(gl, land);
    known.set(land, textures);
    return textures;
  };

  return {
    draw: (frame) => {
      const { patches, lying, width, height, scale, drawnBox } = frame;
      forget(patches);
      if (patches.length === 0 || lying <= 0) return;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, width * scale, height * scale);
      gl.useProgram(leaves.program);
      gl.bindVertexArray(leaves.vertices);
      keepToBox(gl, drawnBox, { height, scale });
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      setLeafFrame(leaves, frame);
      for (const patch of patches) drawLeafPatch(leaves, patch, texturesOf(patch.land), frame);
      gl.disable(gl.BLEND);
      gl.disable(gl.SCISSOR_TEST);
      gl.bindVertexArray(null);
    },
    dispose: () => {
      forget([]);
      leaves.buffers.forEach((buffer) => { gl.deleteBuffer(buffer); });
      gl.deleteVertexArray(leaves.vertices);
      gl.deleteProgram(leaves.program);
    },
  };
};

export { createLeafPass };
