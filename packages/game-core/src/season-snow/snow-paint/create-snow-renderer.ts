/* @layer bridge-wasm @kind logic */
import { entriesTexture } from '../../hd-water/water-renderer/entries-texture';
import { paletteTexture } from '../../hd-water/water-renderer/palette-texture';
import { uploadPicture } from '../../hd-water/water-renderer/upload-picture';
import { uploadMask } from '../../shadow-casting/gl-passes';
import type { Layer } from '../../shadow-casting/gl-passes';
import { landScissor } from '../../shadow-casting/joined-land';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import type { SnowLand } from '../snow-land';
import { mixedLook } from '../../seasons/season-look';
import { bodyList } from './body-list';
import { fieldTexture } from './field-texture';
import { fitDepth } from './fit-depth';
import { forgetCovers } from './forget-covers';
import { landTextures } from './land-textures';
import { openSnowGl } from './open-snow-gl';
import { FULL, ROWS_BELOW, TONES } from './snow-paint.constants';
import type { CoverRun, ShownCover, SnowGl, SnowRenderer, SnowScene } from './snow-paint.type';

const tonesOf = ({ cover }: SnowScene): Float32Array => Float32Array.from(TONES[cover].flatMap((tone) => [...tone.map((value) => value / FULL), 1]));

const scissorOf = ({ mask: { width, height }, left, top }: SnowScene, land: SnowLand, target: { width: number; height: number }, isFlipped: boolean): readonly [number, number, number, number] | null => {
  const [x, y] = areaHome(land.area), rows = isFlipped ? height : target.height;
  return landScissor({ land: { left: x, top: y, right: x + land.width, bottom: y + land.height }, seen: { left, top, right: left + width, bottom: top + rows }, target, isFlipped });
};

const measureCover = (snow: SnowGl, scene: SnowScene, { land, field }: ShownCover, isCut: boolean): Layer => {
  const { mask: { width, height }, left, top, amount } = scene, [homeX, homeY] = areaHome(land.area), depth = fitDepth(snow, width, height + ROWS_BELOW);
  if (land.isBare && isCut) return depth;
  const scissor = isCut ? scissorOf(scene, land, depth, false) : undefined;
  if (scissor !== null) snow.measure.run({
    target: depth, box: [0, 0, width, depth.height], textures: { u_hold: landTextures(snow, land).hold, u_field: fieldTexture(snow, field) }, ...(scissor ? { scissor } : {}),
    floats: { u_amount: amount, u_isSnow: land.cover === 'snow' ? 1 : 0 }, vectors: { u_origin: [left - homeX, top - homeY] },
  });
  return depth;
};

const showCover = (snow: SnowGl, scene: SnowScene, { land }: ShownCover, { depth, isFirst, scissor }: CoverRun): void => {
  const { drawingBufferWidth, drawingBufferHeight } = snow.gl, target = { framebuffer: null, width: drawingBufferWidth, height: drawingBufferHeight };
  const { mask: { width, height }, colors, left, top, amount, sun } = scene, [homeX, homeY] = areaHome(land.area), origin = [left - homeX, top - homeY], isSnow = land.cover === 'snow';
  const { look } = landTextures(snow, land), { gain, shade, saturation } = mixedLook(scene.shares, !isSnow);
  snow.show.run({
    target, box: [0, 0, width, height], isFlipped: true, ...(scissor ? { scissor } : {}),
    textures: { u_picture: snow.picture, u_depth: depth.texture, u_look: look, u_mask: snow.mask, u_entries: snow.entries, u_palette: snow.palette },
    floats: { u_amount: amount, u_isSnow: isSnow ? 1 : 0, u_isBare: land.isBare ? 1 : 0, u_saturation: saturation, u_isFirst: isFirst ? 1 : 0, u_isMarked: scene.isMarked ? 1 : 0, u_bright: colors.brightness, u_veil: colors.veilShare },
    vectors: { u_origin: origin, u_home: [homeX, homeY], u_size: [land.width, land.height], u_sun: sun, u_gain: gain, u_shade: shade },
    lists: { u_bodies: bodyList(scene), u_tones: tonesOf(scene) },
  });
};

const paintJoined = (snow: SnowGl, scene: SnowScene): void => {
  const depth = fitDepth(snow, scene.mask.width, scene.mask.height + ROWS_BELOW);
  snow.gl.bindFramebuffer(snow.gl.FRAMEBUFFER, depth.framebuffer);
  snow.gl.clearColor(0, 0, 0, 0);
  snow.gl.clear(snow.gl.COLOR_BUFFER_BIT);
  for (const cover of scene.covers) measureCover(snow, scene, cover, true);
  const { drawingBufferWidth: width, drawingBufferHeight: height } = snow.gl;
  for (const [at, cover] of scene.covers.entries()) {
    const isFirst = at === 0, scissor = isFirst ? undefined : scissorOf(scene, cover.land, { width, height }, true);
    if (scissor === null) continue;
    if (!isFirst) paletteTexture(snow.gl, scene.paletteOf?.(cover.land.area) ?? scene.colors.palette, snow.palette);
    showCover(snow, scene, cover, { depth, isFirst, ...(scissor ? { scissor } : {}) });
  }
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
      if (scene.paletteOf) paintJoined(snow, scene);
      else for (const [at, cover] of covers.entries()) showCover(snow, scene, cover, { depth: measureCover(snow, scene, cover, false), isFirst: at === 0 });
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
