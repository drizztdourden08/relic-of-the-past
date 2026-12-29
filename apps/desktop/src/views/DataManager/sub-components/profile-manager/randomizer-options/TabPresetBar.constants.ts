/* @layer renderer-components @kind constants */
import type { OptionTabId } from '@app/hooks/randomizer/option-tab-model';

const PRESET_TABS: ReadonlySet<OptionTabId> = new Set<OptionTabId>(['shops', 'capacity', 'pond']);

export { PRESET_TABS };
