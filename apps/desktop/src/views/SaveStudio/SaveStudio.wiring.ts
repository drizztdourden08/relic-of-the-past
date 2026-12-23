/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { rangeMarks } from '@rotp/game-core';
import type { SettleLinks, WarnBlock } from '@rotp/game-core';
import type { StudioTabDef } from './behavior/studio-tab.type';

const FILE_TAB_ID = 'file';

const FILE_TAB: StudioTabDef = { id: FILE_TAB_ID, label: msg('save-studio:tabs.file'), order: 0, Component: null, owns: () => false };

const STUDIO_TABS: readonly StudioTabDef[] = [FILE_TAB];

const STUDIO_SETTLE: readonly SettleLinks[] = [];

const STUDIO_WARN: readonly WarnBlock[] = [rangeMarks];

export { FILE_TAB_ID, STUDIO_SETTLE, STUDIO_TABS, STUDIO_WARN };
