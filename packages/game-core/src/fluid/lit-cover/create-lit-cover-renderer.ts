/* @layer bridge-wasm @kind logic */
import type { LitCoverRenderer } from './create-lit-cover-renderer.type';
import { PIXEL_BYTES, PLAIN_LEVEL } from './lit-cover.constants';
import type { CoverScene } from './lit-cover.type';
import { openLitCoverGl } from './open-lit-cover-gl';
import type { LitCoverGl } from './open-lit-cover-gl.type';

const upload = ({ gl }: LitCoverGl, texture: WebGLTexture, data: Uint8Array, { width, height }: CoverScene): void => {
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, PIXEL_BYTES);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
};

const drawCover = ({ pass, textures }: LitCoverGl, canvas: HTMLCanvasElement, { width, height, moved, link }: CoverScene): void => pass.run({
  target: { framebuffer: null, width: canvas.width, height: canvas.height }, box: [0, 0, width, height], isFlipped: true,
  textures: { u_lit: textures.lit, u_plain: textures.plain, u_shares: textures.shares },
  vectors: { u_moved: moved, u_link: link }, floats: { u_level: PLAIN_LEVEL, u_litLevel: PLAIN_LEVEL + Math.log2(canvas.height / height) },
});

const createLitCoverRenderer = (canvas: HTMLCanvasElement): LitCoverRenderer | null => {
  const opened = openLitCoverGl(canvas);
  if (!opened) return null;
  const { gl, quad, pass, textures } = opened;
  return {
    take: (lit) => {
      if (canvas.width !== lit.width) canvas.width = lit.width;
      if (canvas.height !== lit.height) canvas.height = lit.height;
      gl.bindTexture(gl.TEXTURE_2D, textures.lit);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, lit);
      gl.generateMipmap(gl.TEXTURE_2D);
    },
    render: (scene) => {
      if (gl.isContextLost()) return false;
      upload(opened, textures.shares, scene.shares, scene);
      upload(opened, textures.plain, scene.plain, scene);
      gl.generateMipmap(gl.TEXTURE_2D);
      drawCover(opened, canvas, scene);
      return true;
    },
    dispose: () => {
      pass.dispose();
      for (const texture of Object.values(textures)) gl.deleteTexture(texture);
      gl.deleteBuffer(quad);
    },
  };
};

export { createLitCoverRenderer };
