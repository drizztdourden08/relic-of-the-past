/* @layer renderer-components @kind constants */
import { ENTRY_TABS, TAB_KINDS } from '../SpriteStudio.constants';

const GROUPS = ENTRY_TABS.filter((tab) => TAB_KINDS[tab] !== null);

export { GROUPS };
