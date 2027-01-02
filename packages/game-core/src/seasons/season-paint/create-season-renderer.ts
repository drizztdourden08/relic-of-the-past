/* @layer bridge-wasm @kind logic */
import { entriesTexture } from '../../hd-water/water-renderer/entries-texture';
import { paletteTexture } from '../../hd-water/water-renderer/palette-texture';
import { uploadPicture } from '../../hd-water/water-renderer/upload-picture';
import { uploadMask } from '../../shadow-casting/gl-passes';
import { forgetMarks } from './forget-marks';
import { openSeasonGl } from './open-season-gl';
import { paintLand } from './paint-land';
import type { SeasonRenderer } from './season-paint.type';

const createSeasonRenderer = (canvas: HTMLCanvasElement): SeasonRenderer | null => {
  const season = openSeasonGl(canvas);
  if (!season) return null;
  const { gl, quad, paint, leaves } = season;
  return {
    render: (picture, scene, drawnBox) => {
      const { lands, mask, colors } = scene, { width, height } = picture;
      if (gl.isContextLost() || lands.length === 0 || width === 0) return false;
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      uploadPicture(gl, season.picture, picture);
      uploadMask(gl, season.mask, mask);
      entriesTexture(gl, { data: colors.entries, width: mask.width, height: mask.height }, season.entries);
      paletteTexture(gl, colors.palette, season.palette);
      forgetMarks(season, lands);
      for (const [at, land] of lands.entries()) paintLand(season, scene, land, { isFirst: at === 0, target: { width, height } });
      leaves.draw({ ...scene, drawnBox, mask: season.mask, width: mask.width, height: mask.height, scale: width / mask.width, brightness: colors.brightness });
      return true;
    },
    dispose: () => {
      forgetMarks(season, []);
      paint.dispose();
      leaves.dispose();
      for (const texture of [season.picture, season.mask, season.entries, season.palette]) gl.deleteTexture(texture);
      gl.deleteBuffer(quad);
    },
  };
};

export { createSeasonRenderer };
