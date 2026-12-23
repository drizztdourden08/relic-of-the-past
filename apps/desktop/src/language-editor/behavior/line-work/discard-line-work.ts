/* @layer renderer-components @kind logic */
import { lineDrafts } from './line-drafts';
import { NO_SET_WORK } from './line-work.constants';
import { useLineWorkStore } from './useLineWorkStore';

const discardLineWork = (setId: string): void => {
  lineDrafts.write(setId, NO_SET_WORK);
  useLineWorkStore.setState((state) => ({
    sets: Object.fromEntries(Object.entries(state.sets).filter(([id]) => id !== setId)),
  }));
};

export { discardLineWork };
