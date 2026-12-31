/* @layer bridge-wasm @kind logic */
import { entriesTexture } from '../../hd-water/water-renderer/entries-texture';
import { paletteTexture } from '../../hd-water/water-renderer/palette-texture';
import { uploadPicture } from '../../hd-water/water-renderer/upload-picture';
import { uploadMask } from '../../shadow-casting/gl-passes';
import { landScissor } from '../../shadow-casting/joined-land';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { mixedLook } from '../season-look';
import { forgetMarks } from './forget-marks';
import { marksTexture } from './marks-texture';
import { openSeasonGl } from './open-season-gl';
import type { SeasonRenderer } from './season-paint.type';

const createSeasonRenderer = (canvas: HTMLCanvasElement): SeasonRenderer | null => {
  const season = openSeasonGl(canvas);
  if (!season) return null;
  const { gl, quad, paint, leaves } = season;
  return {
    render: (picture, scene, drawnBox) => {
      const { lands, shares, isDark, mask, colors, wind, seconds, left, top, paletteOf } = scene, { width, height } = picture;
      if (gl.isContextLost() || lands.length === 0 || width === 0) return false;
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      uploadPicture(gl, season.picture, picture);
      uploadMask(gl, season.mask, mask);
      entriesTexture(gl, { data: colors.entries, width: mask.width, height: mask.height }, season.entries);
      paletteTexture(gl, colors.palette, season.palette);
      forgetMarks(season, lands);
      const { gain, shade, saturation } = mixedLook(shares, isDark);
      for (const [at, land] of lands.entries()) {
        const home = areaHome(land.area), seen = { left, top, right: left + mask.width, bottom: top + mask.height };
        const scissor = paletteOf && at > 0 ? landScissor({ land: { left: home[0], top: home[1], right: home[0] + land.width, bottom: home[1] + land.height }, seen, target: { width, height }, isFlipped: true }) : undefined;
        if (scissor === null) continue;
        if (paletteOf && at > 0) paletteTexture(gl, paletteOf(land.area) ?? colors.palette, season.palette);
        paint.run({
          target: { framebuffer: null, width, height }, box: [0, 0, mask.width, mask.height], isFlipped: true, ...(scissor ? { scissor } : {}),
          textures: { u_marks: marksTexture(season, land), u_picture: season.picture, u_mask: season.mask, u_entries: season.entries, u_palette: season.palette },
          floats: {
            u_isFirst: at === 0 ? 1 : 0, u_isDark: isDark ? 1 : 0, u_bright: colors.brightness, u_veil: colors.veilShare,
            u_autumn: shares.autumn, u_spring: shares.spring, u_saturation: saturation, u_seconds: seconds,
          },
          vectors: { ...wind, u_view: [left - home[0], top - home[1]], u_home: home, u_size: [land.width, land.height], u_gain: gain, u_shade: shade },
        });
      }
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
