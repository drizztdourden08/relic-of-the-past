/* @layer bridge-wasm @kind logic */
import type { ScenePiece } from '../../height-scene';
import { createTexture } from '../../../webgl/gl-helpers';
import type { JoinedSlot } from './joined-slot.type';

const layPanes = (gl: WebGL2RenderingContext, { panes: known }: JoinedSlot, pieces: readonly ScenePiece[]): void => {
  for (const [scene, texture] of known) {
    if (pieces.some((piece) => piece.scene === scene)) continue;
    gl.deleteTexture(texture);
    known.delete(scene);
  }
  for (const { scene } of pieces) {
    if (!scene.panes || known.has(scene)) continue;
    const { width, height, data } = scene.panes, texture = createTexture(gl);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
    known.set(scene, texture);
  }
};

export { layPanes };
