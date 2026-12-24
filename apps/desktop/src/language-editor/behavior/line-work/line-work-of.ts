/* @layer renderer-components @kind logic */
import { lineDrafts } from './line-drafts';
import type { SetWork } from './line-work.type';
import { useLineWorkStore } from './useLineWorkStore';

const lineWorkOf = (setId: string): SetWork => {
  const { sets } = useLineWorkStore.getState();
  const held = sets[setId];
  if (held) return held;
  const kept = lineDrafts.read(setId);
  useLineWorkStore.setState({ sets: { ...sets, [setId]: kept } });
  return kept;
};

export { lineWorkOf };
