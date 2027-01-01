/* @layer shared-features @kind logic */
import type { GraphicsSettings } from '../settings/graphics-settings.type';
import { ALL_PICTURE_PARTS } from './all-picture-parts.constants';
import type { PicturePreset } from './picture-parts.type';
import { PRESET_LIGHT, PRESET_MASTERS } from './picture-presets.constants';

const picturePresetPatch = (preset: PicturePreset, { rainShowers }: Pick<GraphicsSettings, 'rainShowers'>): Partial<GraphicsSettings> => {
  const masters = PRESET_MASTERS[preset];
  if (preset === 'original') return masters;
  return { ...masters, ...PRESET_LIGHT, pictureParts: ALL_PICTURE_PARTS, rainShowers: masters.hdWeather ? 'normal' : rainShowers };
};

export { picturePresetPatch };
