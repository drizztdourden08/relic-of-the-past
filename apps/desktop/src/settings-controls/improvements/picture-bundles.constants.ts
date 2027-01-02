/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { PART_GROUPS, PICTURE_PARTS } from '@rotp/features';
import type { PicturePart } from '@rotp/features';

const pictureBundle = (group: typeof PART_GROUPS[PicturePart], master: string, quiet: readonly PicturePart[], extras = {}) => {
  const parts = PICTURE_PARTS.filter((part) => PART_GROUPS[part] === group);
  const values = (all: boolean) => ({
    [master]: group === 'seasons' ? 'changing' : true,
    ...Object.fromEntries(parts.map((part) => [`pictureParts.${part}`, all || quiet.includes(part)])),
    ...extras,
  });
  return { presets: [
    { id: 'off', label: msg('settings-graphics:seasons.off'), values: { [master]: group === 'seasons' ? 'off' : false } },
    { id: 'subtle', label: msg('settings-improvements:preset.subtle'), values: values(false) },
    { id: 'full', label: msg('settings-improvements:preset.full'), values: values(true) },
  ] };
};

const PICTURE_BUNDLES = {
  light: pictureBundle('light', 'postProcessingShadows', ['sunShadows', 'figureShadows', 'feetLine', 'roomLight', 'litWindows'], {
    lightTime: 'moves', lightDayMinutes: 24, lightHour: 12, flameStyle: 'pixel',
  }),
  ground: pictureBundle('ground', 'hdGround', ['groundGrass', 'groundFloors', 'groundStone']),
  water: pictureBundle('water', 'hdWater', ['waterOpen', 'waterFalls', 'waterPools']),
  weather: pictureBundle('weather', 'hdWeather', ['rain', 'wetGround'], { rainShowers: 'normal' }),
  seasons: pictureBundle('seasons', 'seasons', ['leaves', 'winter']),
};

export { PICTURE_BUNDLES };
