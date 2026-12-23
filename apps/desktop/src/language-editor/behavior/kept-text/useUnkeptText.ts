/* @layer renderer-components @kind hook */
import { LINE_DRAFTS_PREFIX } from '../line-work/line-work.constants';
import { SET_JOURNAL_PREFIX } from '../persistence/set-journal.constants';
import { useUnkeptStore } from './useUnkeptStore';

const useUnkeptText = (id: string | null): boolean => useUnkeptStore(({ keys }) => (
  id !== null && (keys.includes(`${SET_JOURNAL_PREFIX}${id}`) || keys.includes(`${LINE_DRAFTS_PREFIX}${id}`))
));

export { useUnkeptText };
