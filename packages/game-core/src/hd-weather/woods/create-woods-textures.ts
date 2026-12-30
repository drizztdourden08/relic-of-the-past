/* @layer bridge-wasm @kind logic */
import { createTexture } from '../../webgl/gl-helpers';
import { byteTexture } from './byte-texture';
import { NO_LAND } from './woods.constants';
import type { Crowns, Standing, WoodsTextures } from './woods.type';

const createWoodsTextures = (gl: WebGL2RenderingContext): WoodsTextures => {
  const cover = createTexture(gl), treetops = createTexture(gl), rise = createTexture(gl), hollows = createTexture(gl);
  const now: { crowns: Crowns | null; standing: Standing | null } = { crowns: null, standing: null };
  return {
    crowns: (crowns) => {
      if (crowns && now.crowns !== crowns) {
        byteTexture(gl, { data: crowns.cover, width: crowns.cols, height: crowns.rows, channels: 2 }, cover);
        byteTexture(gl, { data: crowns.treetops, width: crowns.size[0], height: crowns.size[1], channels: 1 }, treetops);
        now.crowns = crowns;
      }
      return { textures: { u_crowns: cover, u_treetops: treetops }, land: crowns ? [...crowns.home, ...crowns.size] : NO_LAND };
    },
    standing: (standing) => {
      const { width, height, home, shelter: { cells, cols, rows } } = standing;
      if (now.standing !== standing) {
        byteTexture(gl, { data: standing.rise, width, height, channels: 1 }, rise);
        byteTexture(gl, { data: cells, width: cols, height: rows, channels: 1 }, hollows);
      }
      now.standing = standing;
      return { textures: { u_standing: rise, u_shelter: hollows }, land: [...home, width, height] };
    },
    dispose: () => { for (const texture of [cover, treetops, rise, hollows]) gl.deleteTexture(texture); },
  };
};

export { createWoodsTextures };
