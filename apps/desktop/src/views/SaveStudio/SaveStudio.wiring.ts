/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { StudioTabEntry } from './SaveStudio.type';

const FILE_TAB_ID = 'file';

const STUDIO_TABS: readonly StudioTabEntry[] = [
  { id: FILE_TAB_ID, label: msg('save-studio:tabs.file'), order: 0 },
];

export { FILE_TAB_ID, STUDIO_TABS };
