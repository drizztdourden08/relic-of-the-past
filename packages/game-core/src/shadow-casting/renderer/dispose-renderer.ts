/* @layer bridge-wasm @kind logic */
import type { Renderer } from './renderer.type';

const disposeRenderer = ({ gl, quad, passes, textures, picture, mask, layers }: Renderer): void => {
  gl.deleteBuffer(quad);
  for (const pass of Object.values(passes)) pass.dispose();
  for (const texture of [...Object.values(textures), picture, mask]) gl.deleteTexture(texture);
  for (const layer of Object.values(layers)) {
    if (!layer) continue;
    gl.deleteFramebuffer(layer.framebuffer);
    gl.deleteTexture(layer.texture);
  }
};

export { disposeRenderer };
