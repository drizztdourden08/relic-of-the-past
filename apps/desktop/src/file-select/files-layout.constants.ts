/* @layer renderer-hud @kind constants */
import type { DrawnLook } from './file-select.type';

const LAYOUT_OF_LOOK: Readonly<Record<DrawnLook, string>> = { enhanced: 'compact', majora: 'default', modern: 'modern', relic: 'relic' };

export { LAYOUT_OF_LOOK };
