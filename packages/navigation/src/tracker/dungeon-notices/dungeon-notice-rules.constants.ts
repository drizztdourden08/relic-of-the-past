/* @layer bridge-wasm @kind constants */
import { holdsKeyItems } from './holds-key-items';
import { isEveryCheckCollected } from './is-every-check-collected';
import type { DungeonNoticeRules } from './dungeon-notices.type';

const DUNGEON_NOTICE_RULES: DungeonNoticeRules = {
  'key-items': holdsKeyItems,
  'every-check': isEveryCheckCollected,
};

export { DUNGEON_NOTICE_RULES };
