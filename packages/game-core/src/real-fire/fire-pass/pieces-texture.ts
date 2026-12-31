/* @layer bridge-wasm @kind logic */
import { createTexture } from '../../webgl/gl-helpers';
import { ROW_TEXELS } from '../pieces';
import type { PiecesTexture } from './create-fire-pass.type';

const piecesTexture = (gl: WebGL2RenderingContext): PiecesTexture => {
  const texture = createTexture(gl, gl.NEAREST);
  return {
    texture,
    fill: ({ pieces, made }) => {
      if (made === 0) return;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, ROW_TEXELS, made, 0, gl.RGBA, gl.FLOAT, pieces);
    },
  };
};

export { piecesTexture };
