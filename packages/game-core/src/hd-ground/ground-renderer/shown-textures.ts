/* @layer bridge-wasm @kind logic */
import type { GroundBake } from '../ground-bake';
import type { GroundGl } from './ground-renderer.type';

const shownTextures = ({ textures }: GroundGl, { entries, clean, layers }: GroundBake, living: WebGLTexture | null): Record<string, WebGLTexture> => ({
  u_picture: textures.picture, u_mask: textures.mask, u_shown: textures.entries, u_tones: textures.tones, u_palette: textures.palette,
  u_entries: entries, u_clean: clean, u_baked: layers.baked.texture, u_under: layers.under.texture, u_living: living ?? textures.picture,
});

export { shownTextures };
