/* @layer bridge-wasm @kind logic */
import { paletteTexture } from '../../hd-water/water-renderer/palette-texture';
import { landScissor } from '../../shadow-casting/joined-land';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import type { SeasonLand } from '../season-land';
import { mixedLook } from '../season-look';
import { marksTexture } from './marks-texture';
import { plantLists } from './plant-lists';
import type { LandRun, SeasonGl, SeasonScene } from './season-paint.type';

const paintLand = (season: SeasonGl, scene: SeasonScene, land: SeasonLand, { isFirst, target }: LandRun): void => {
  const { shares, isDark, mask, colors, wind, seconds, left, top, plants, paletteOf } = scene, home = areaHome(land.area), { gain, shade, saturation } = mixedLook(shares, isDark);
  const rect = { left: home[0], top: home[1], right: home[0] + land.width, bottom: home[1] + land.height }, seen = { left, top, right: left + mask.width, bottom: top + mask.height };
  const isJoined = paletteOf !== null && paletteOf !== undefined && !isFirst, scissor = isJoined ? landScissor({ land: rect, seen, target, isFlipped: true }) : undefined;
  if (scissor === null) return;
  if (isJoined) paletteTexture(season.gl, paletteOf(land.area) ?? colors.palette, season.palette);
  season.paint.run({
    target: { framebuffer: null, ...target }, box: [0, 0, mask.width, mask.height], isFlipped: true, ...(scissor ? { scissor } : {}),
    textures: { u_marks: marksTexture(season, land), u_picture: season.picture, u_mask: season.mask, u_entries: season.entries, u_palette: season.palette },
    floats: {
      u_isFirst: Number(isFirst), u_isBare: Number(land.isBare ?? false), u_isDark: Number(isDark), u_bright: colors.brightness, u_veil: colors.veilShare,
      u_autumn: shares.autumn, u_spring: shares.spring, u_saturation: saturation, u_seconds: seconds,
    },
    lists: plantLists(plants),
    vectors: { ...wind, u_view: [left - home[0], top - home[1]], u_home: home, u_size: [land.width, land.height], u_gain: gain, u_shade: shade },
  });
};

export { paintLand };
