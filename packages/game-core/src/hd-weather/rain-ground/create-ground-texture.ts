/* @layer bridge-wasm @kind logic */
import { numberTexture } from '../../hd-water/water-field';
import { NO_GROUND, TILE_PX } from './rain-ground.constants';
import type { GroundTexture, RainGround } from './rain-ground.type';

const createGroundTexture = (gl: WebGL2RenderingContext): GroundTexture => {
  const now: { texture: WebGLTexture | null; ground: RainGround | null } = { texture: null, ground: null };
  return {
    show: (found) => {
      const ground = found ?? now.ground ?? NO_GROUND, { cells, cols, rows, home } = ground;
      const texture = now.texture && now.ground === ground ? now.texture : numberTexture(gl, { data: cells, width: cols, height: rows }, now.texture);
      Object.assign(now, { texture, ground });
      return { texture, place: [...home, cols * TILE_PX, rows * TILE_PX] };
    },
    dispose: () => gl.deleteTexture(now.texture),
  };
};

export { createGroundTexture };
