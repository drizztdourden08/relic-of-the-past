/* @layer bridge-wasm @kind logic */
import { createTexture } from '../../webgl/gl-helpers';
import { byteTexture } from './byte-texture';
import type { Standing, WoodsTextures } from './woods.type';

const NO_COLORS = { data: new Uint8Array(4), width: 1, height: 1, isColor: true };

const createWoodsTextures = (gl: WebGL2RenderingContext): WoodsTextures => {
  const rise = createTexture(gl), hollows = createTexture(gl), land = createTexture(gl);
  const now: { standing: Standing | null } = { standing: null };
  return {
    standing: (standing) => {
      const { width, height, home, colors, shelter: { cells, cols, rows } } = standing;
      if (now.standing !== standing) {
        byteTexture(gl, { data: standing.rise, width, height, isColor: false }, rise);
        byteTexture(gl, { data: cells, width: cols, height: rows, isColor: false }, hollows);
        byteTexture(gl, colors ? { data: new Uint8Array(colors.buffer), width, height, isColor: true } : NO_COLORS, land);
      }
      now.standing = standing;
      return { textures: { u_standing: rise, u_shelter: hollows, u_landColors: land }, land: [...home, width, height] };
    },
    dispose: () => { for (const texture of [rise, hollows, land]) gl.deleteTexture(texture); },
  };
};

export { createWoodsTextures };
