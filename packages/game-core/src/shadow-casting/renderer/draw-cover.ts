/* @layer bridge-wasm @kind logic */
import type { Renderer } from './renderer-state.type';
import type { ShadowRenderer } from './renderer.type';
import { uploadFrame } from './upload-frame';

const drawCover = (renderer: Renderer, ...[{ picture, width, height }, mask]: Parameters<ShadowRenderer['cover']>): void => {
  const { gl, passes } = renderer;
  uploadFrame(renderer, { picture, mask });
  passes.cover.run({
    target: { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight }, isFlipped: true, box: [0, 0, width, height],
    textures: { u_picture: renderer.picture, u_mask: renderer.mask }, vectors: { u_frame: [width, height] },
  });
};

export { drawCover };
