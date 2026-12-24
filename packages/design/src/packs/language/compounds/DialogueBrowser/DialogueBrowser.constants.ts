/* @layer renderer-components @kind constants */
import type { EntryViewMode } from '../../behavior/language-behavior.type';

const MODES_WITH_FONT: readonly EntryViewMode[] = ['read', 'preview'];
const MODES_WITHOUT_FONT: readonly EntryViewMode[] = ['read'];

const NO_PROBLEMS: ReadonlySet<string> = new Set<string>();

const NAME_FILTER = { category: 'all', changed: false, problem: false, unused: false };

export { MODES_WITH_FONT, MODES_WITHOUT_FONT, NAME_FILTER, NO_PROBLEMS };
