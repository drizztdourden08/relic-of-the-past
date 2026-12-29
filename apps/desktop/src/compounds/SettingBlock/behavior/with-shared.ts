/* @layer renderer-components @kind logic */
import type { BlockSetting } from '@rotp/randomizer';

const withShared = (setting: BlockSetting, shared: boolean): BlockSetting => ({ ...setting, shared });

export { withShared };
