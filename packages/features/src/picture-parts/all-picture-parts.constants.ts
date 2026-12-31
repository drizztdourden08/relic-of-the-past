/* @layer shared-features @kind constants */
import { PART_GROUPS } from './picture-parts.constants';
import type { PicturePart, PictureParts } from './picture-parts.type';

const PICTURE_PARTS = Object.keys(PART_GROUPS) as PicturePart[];

const ALL_PICTURE_PARTS = Object.fromEntries(PICTURE_PARTS.map((part) => [part, true])) as PictureParts;

export { ALL_PICTURE_PARTS, PICTURE_PARTS };
