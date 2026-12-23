/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { rangeMarks, settleAbilities, settleBottles } from '@rotp/game-core';
import type { SettleLinks, WarnBlock } from '@rotp/game-core';
import { crossWarnings, settleLinks } from '@rotp/navigation';
import { ownsNoField } from './behavior/owns-no-field';
import type { StudioTabDef } from './behavior/studio-tab.type';
import { CHECKS_TAB_ID, CHECKS_TAB_ORDER, ChecksTab } from './sub-components/ChecksTab';
import { DUNGEONS_TAB_ID, DUNGEONS_TAB_ORDER, DungeonsTab, ownsDungeonField } from './sub-components/DungeonsTab';
import { FLAGS_TAB_ID, FLAGS_TAB_ORDER, FlagsTab, ownsFlagField } from './sub-components/FlagsTab';
import { ItemsTab, ownsItemField } from './sub-components/ItemsTab';
import { RAW_TAB_ID, RAW_TAB_ORDER, RawTab } from './sub-components/RawTab';
import { STORY_TAB_ID, STORY_TAB_ORDER, StoryTab } from './sub-components/StoryTab';
import { WORLD_TAB_ID, WORLD_TAB_ORDER, WorldTab, ownsWorldField } from './sub-components/WorldTab';

const FILE_TAB_ID = 'file';

const FILE_TAB: StudioTabDef = { id: FILE_TAB_ID, label: msg('save-studio:tabs.file'), order: 0, Component: null, owns: () => false };

const ITEMS_TAB: StudioTabDef = {
  id: 'items', label: msg('save-studio-items:tab.label'), order: 1, Component: ItemsTab, owns: ownsItemField,
};

const DUNGEONS_TAB: StudioTabDef = {
  id: DUNGEONS_TAB_ID, label: msg('save-studio-dungeons:tab.label'), order: DUNGEONS_TAB_ORDER, Component: DungeonsTab, owns: ownsDungeonField,
};

/** Every field has a line in the Raw tab, so a jump to a field no other tab edits lands there. */
const STORY_TAB: StudioTabDef = {
  id: STORY_TAB_ID, label: msg('save-studio-story:tab.label'), order: STORY_TAB_ORDER, Component: StoryTab, owns: ownsNoField,
};

const CHECKS_TAB: StudioTabDef = {
  id: CHECKS_TAB_ID, label: msg('save-studio-checks:tab.label'), order: CHECKS_TAB_ORDER, Component: ChecksTab, owns: ownsNoField,
};

const RAW_TAB: StudioTabDef = {
  id: RAW_TAB_ID, label: msg('save-studio-raw:tab.label'), order: RAW_TAB_ORDER, Component: RawTab, owns: () => true,
};

const FLAGS_TAB: StudioTabDef = {
  id: FLAGS_TAB_ID, label: msg('save-studio-flags:tab.label'), order: FLAGS_TAB_ORDER, Component: FlagsTab, owns: ownsFlagField,
};

const WORLD_TAB: StudioTabDef = {
  id: WORLD_TAB_ID, label: msg('save-studio-world:tab.label'), order: WORLD_TAB_ORDER, Component: WorldTab, owns: ownsWorldField,
};

const STUDIO_TABS: readonly StudioTabDef[] = [
  FILE_TAB, ITEMS_TAB, DUNGEONS_TAB, STORY_TAB, CHECKS_TAB, FLAGS_TAB, WORLD_TAB, RAW_TAB,
];

/**
 * The writes the game makes with an edit: gear sets its ability bit, a bottle change moves the
 * selected bottle, and the story rules add what the game writes beside a story step.
 */
const STUDIO_SETTLE: readonly SettleLinks[] = [settleAbilities, settleBottles, settleLinks];

const STUDIO_WARN: readonly WarnBlock[] = [rangeMarks, crossWarnings];

export { FILE_TAB_ID, STUDIO_SETTLE, STUDIO_TABS, STUDIO_WARN };
