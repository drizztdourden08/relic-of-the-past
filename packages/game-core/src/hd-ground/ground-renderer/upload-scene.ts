/* @layer bridge-wasm @kind logic */
import { entriesTexture } from '../../hd-water/water-renderer/entries-texture';
import { paletteTexture } from '../../hd-water/water-renderer/palette-texture';
import { uploadPicture } from '../../hd-water/water-renderer/upload-picture';
import { uploadMask } from '../../shadow-casting/gl-passes';
import type { GroundGl, GroundScene } from './ground-renderer.type';
import { groundTones } from './ground-tones';
import { tonesTexture } from './tones-texture';

const uploadScene = ({ gl, textures }: GroundGl, picture: HTMLCanvasElement, { mask, colors }: GroundScene): void => {
  uploadPicture(gl, textures.picture, picture);
  uploadMask(gl, textures.mask, mask);
  entriesTexture(gl, { data: colors.entries, width: mask.width, height: mask.height }, textures.entries);
  paletteTexture(gl, colors.palette, textures.palette);
  tonesTexture(gl, groundTones(colors.palette), textures.tones);
};

export { uploadScene };
