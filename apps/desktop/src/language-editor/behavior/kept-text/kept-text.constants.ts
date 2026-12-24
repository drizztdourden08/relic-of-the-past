/* @layer renderer-components @kind constants */
import { LINE_DRAFTS_PREFIX } from '../line-work/line-work.constants';
import { NAME_DRAFTS_PREFIX } from '../names/name-drafts.constants';
import { SET_JOURNAL_PREFIX } from '../persistence/set-journal.constants';

const SET_PREFIXES: readonly string[] = [SET_JOURNAL_PREFIX, LINE_DRAFTS_PREFIX, NAME_DRAFTS_PREFIX];

export { SET_PREFIXES };
