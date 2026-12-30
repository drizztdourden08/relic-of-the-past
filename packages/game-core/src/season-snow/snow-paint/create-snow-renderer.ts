/* @layer bridge-wasm @kind logic */
import { entriesTexture } from '../../hd-water/water-renderer/entries-texture';
import { paletteTexture } from '../../hd-water/water-renderer/palette-texture';
import { uploadPicture } from '../../hd-water/water-renderer/upload-picture';
import { uploadMask } from '../../shadow-casting/gl-passes';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { mixedLook } from '../../seasons/season-look';
import { bodyList } from './body-list';
import { fieldTexture } from './field-texture';
import { fitDepth } from './fit-depth';
import { forgetCovers } from './forget-covers';
import { landTextures } from './land-textures';
import { openSnowGl } from './open-snow-gl';
import { FULL, ROWS_BELOW, TONES } from './snow-paint.constants';
import type { ShownCover, SnowGl, SnowRenderer, SnowScene } from './snow-paint.type';

const tonesOf = ({ cover }: SnowScene): Float32Array => Float32Array.from(TONES[cover].flatMap((tone) => [...tone.map((value) => value / FULL), 1]));

const paintCover = (snow: SnowGl, scene: SnowScene, { land, field }: ShownCover, isFirst: boolean): void => {
  const { drawingBufferWidth, drawingBufferHeight } = snow.gl;
  const { mask: { width, height }, colors, left, top, amount, sun } = scene, [homeX, homeY] = areaHome(land.area), origin = [left - homeX, top - homeY], isSnow = land.cover === 'snow';
  const { hold, look } = landTextures(snow, land), depth = fitDepth(snow, width, height + ROWS_BELOW), { gain, shade, saturation } = mixedLook(scene.shares, !isSnow);
  const shared = { u_amount: amount, u_isSnow: isSnow ? 1 : 0 };
  snow.measure.run({
    target: depth, box: [0, 0, width, depth.height], textures: { u_hold: hold, u_field: fieldTexture(snow, field) }, floats: shared, vectors: { u_origin: origin },
  });
  snow.show.run({
    target: { framebuffer: null, width: drawingBufferWidth, height: drawingBufferHeight }, box: [0, 0, width, height], isFlipped: true,
    textures: { u_picture: snow.picture, u_depth: depth.texture, u_look: look, u_mask: snow.mask, u_entries: snow.entries, u_palette: snow.palette },
    floats: { ...shared, u_saturation: saturation, u_isFirst: isFirst ? 1 : 0, u_isMarked: scene.isMarked ? 1 : 0, u_bright: colors.brightness, u_veil: colors.veilShare },
    vectors: { u_origin: origin, u_home: [homeX, homeY], u_size: [land.width, land.height], u_sun: sun, u_gain: gain, u_shade: shade },
    lists: { u_bodies: bodyList(scene), u_tones: tonesOf(scene) },
  });
};

const createSnowRenderer = (canvas: HTMLCanvasElement): SnowRenderer | null => {
  const snow = openSnowGl(canvas);
  if (!snow) return null;
  const { gl } = snow;
  return {
    render: (picture, scene) => {
      const { covers, mask, colors } = scene, { width, height } = picture;
      if (gl.isContextLost() || covers.length === 0 || width === 0) return false;
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      uploadPicture(gl, snow.picture, picture);
      uploadMask(gl, snow.mask, mask);
      entriesTexture(gl, { data: colors.entries, width: mask.width, height: mask.height }, snow.entries);
      paletteTexture(gl, colors.palette, snow.palette);
      forgetCovers(snow, covers);
      for (const [at, cover] of covers.entries()) paintCover(snow, scene, cover, at === 0);
      return true;
    },
    dispose: () => {
      forgetCovers(snow, []);
      snow.measure.dispose();
      snow.show.dispose();
      for (const texture of [snow.picture, snow.mask, snow.entries, snow.palette, snow.untouched, snow.depth?.texture]) gl.deleteTexture(texture ?? null);
      gl.deleteFramebuffer(snow.depth?.framebuffer ?? null);
      gl.deleteBuffer(snow.quad);
    },
  };
};

export { createSnowRenderer };
