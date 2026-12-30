/* @layer shared-asset-extraction @kind logic */
import { JA_GFX_LAYOUT_END, JA_GFX_LAYOUT_MAP_BASE } from './japanese-graphics.constants';
import type { JapaneseGraphicEntry } from './japanese-graphics.type';

const isLayoutEntry = ({ id }: JapaneseGraphicEntry): boolean => id >= JA_GFX_LAYOUT_MAP_BASE && id < JA_GFX_LAYOUT_END;

export { isLayoutEntry };
