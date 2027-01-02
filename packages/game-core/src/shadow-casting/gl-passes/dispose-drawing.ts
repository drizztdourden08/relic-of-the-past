/* @layer bridge-wasm @kind logic */
import type { Drawing } from './dispose-drawing.type';

const disposeDrawing = ({ gl, quad, pass, textures }: Drawing): void => {
  pass.dispose();
  for (const texture of Object.values(textures)) gl.deleteTexture(texture);
  gl.deleteBuffer(quad);
};

export { disposeDrawing };
