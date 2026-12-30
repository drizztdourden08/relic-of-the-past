/* @layer renderer-hud @kind constants */
import type { FileSelectLook } from '@rotp/features';

type DrawnLook = Exclude<FileSelectLook, 'match' | 'original' | 'original-ja'>;

const LAYOUT_OF_LOOK: Readonly<Record<DrawnLook, string>> = { enhanced: 'compact', majora: 'default', modern: 'modern', relic: 'relic' };

const LOOK_OF_LAYOUT: Readonly<Partial<Record<string, string>>> = { 'modern-stream': 'modern' };

export { LAYOUT_OF_LOOK, LOOK_OF_LAYOUT };
