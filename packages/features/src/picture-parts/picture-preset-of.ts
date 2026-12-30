/* @layer shared-features @kind logic */
import type { GraphicsSettings } from '../settings/graphics-settings.type';
import { PICTURE_PARTS } from './all-picture-parts.constants';
import { isPicturePartOn } from './is-picture-part-on';
import { GROUP_MASTERS, PART_GROUPS } from './picture-parts.constants';
import type { PicturePreset } from './picture-parts.type';
import { PRESET_MASTERS } from './picture-presets.constants';

const PRESETS = Object.keys(PRESET_MASTERS) as PicturePreset[];

const hasMastersOf = (settings: GraphicsSettings, preset: PicturePreset): boolean => {
  const masters = PRESET_MASTERS[preset];
  return (Object.keys(masters) as (keyof typeof masters)[]).every((key) => settings[key] === masters[key]);
};

const picturePresetOf = (settings: GraphicsSettings): PicturePreset | null => {
  const isWhole = PICTURE_PARTS.every((part) => !settings[GROUP_MASTERS[PART_GROUPS[part]]] || isPicturePartOn(settings, part));
  const isDry = settings.hdWeather && settings.rainShowers === 'off';
  return isWhole && !isDry ? PRESETS.find((preset) => hasMastersOf(settings, preset)) ?? null : null;
};

export { picturePresetOf };
