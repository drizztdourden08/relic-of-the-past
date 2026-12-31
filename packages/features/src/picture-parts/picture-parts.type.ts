/* @layer shared-types @kind types */
import type { PART_GROUPS } from './picture-parts.constants';
import type { PRESET_MASTERS } from './picture-presets.constants';

type PicturePart = keyof typeof PART_GROUPS;
type PicturePartGroup = (typeof PART_GROUPS)[PicturePart];
type PictureParts = Record<PicturePart, boolean>;
type PicturePreset = keyof typeof PRESET_MASTERS;

export type { PicturePart, PicturePartGroup, PictureParts, PicturePreset };
