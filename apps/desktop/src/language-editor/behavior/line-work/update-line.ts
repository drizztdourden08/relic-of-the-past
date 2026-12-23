/* @layer renderer-components @kind logic */
import { lineDrafts } from './line-drafts';
import { lineWorkOf } from './line-work-of';
import { NO_WORK } from './line-work.constants';
import type { LineUpdate } from './line-work.type';
import { useLineWorkStore } from './useLineWorkStore';

const updateLine = ({ setId, entryId, change }: LineUpdate): void => {
  const lines = lineWorkOf(setId);
  const work = lines[entryId] ?? NO_WORK;
  const next = change(work);
  if (next === work) return;
  const after = { ...lines, [entryId]: next };
  useLineWorkStore.setState((state) => ({ sets: { ...state.sets, [setId]: after } }));
  if (next.tokens !== work.tokens) lineDrafts.write(setId, after);
};

export { updateLine };
