/* @layer renderer-hud @kind constants */
import { DUNGEON_LINES } from './dungeon-lines.constants';
import { GEAR_LINES } from './gear-lines.constants';
import type { HudItemLineTable } from './hud-item-texts.type';
import { ITEM_LINES } from './item-lines.constants';
import { QUEST_LINES } from './quest-lines.constants';

const LINES: HudItemLineTable = { ...ITEM_LINES, ...GEAR_LINES, ...QUEST_LINES, ...DUNGEON_LINES };

export { LINES };
