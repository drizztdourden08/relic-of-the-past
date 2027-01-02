/* @layer shared-features @kind logic */
import type { GraphicsSettings } from '../settings/graphics-settings.type';
import { PICTURE_PARTS } from './all-picture-parts.constants';
import { isPicturePartOn } from './is-picture-part-on';
import { isPictureGroupOn } from './is-picture-group-on';
import { PART_GROUPS } from './picture-parts.constants';
import type { PicturePreset } from './picture-parts.type';
import { PICTURE_PRESETS, PRESET_LIGHT, PRESET_MASTERS } from './picture-presets.constants';

const hasMastersOf = (settings: GraphicsSettings, preset: PicturePreset): boolean => {
  const masters = PRESET_MASTERS[preset];
  return (Object.keys(masters) as (keyof typeof masters)[]).every((key) => settings[key] === masters[key]);
};

const picturePresetOf = (settings: GraphicsSettings): PicturePreset | null => {
  const isWhole = PICTURE_PARTS.every((part) => !isPictureGroupOn(settings, PART_GROUPS[part]) || isPicturePartOn(settings, part));
  const lightMatches = !settings.postProcessingShadows || (Object.keys(PRESET_LIGHT) as (keyof typeof PRESET_LIGHT)[]).every((key) => settings[key] === PRESET_LIGHT[key]);
  const weatherMatches = !settings.hdWeather || settings.rainShowers === 'normal';
  return isWhole && lightMatches && weatherMatches ? PICTURE_PRESETS.find((preset) => hasMastersOf(settings, preset)) ?? null : null;
};

export { picturePresetOf };
