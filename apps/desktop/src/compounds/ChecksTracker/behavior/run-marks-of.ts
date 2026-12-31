/* @layer renderer-components @kind logic */
import type { RunContext } from '@rotp/game-data';
import type { CheckCardProps } from '../ChecksTracker.type';

const runMarksOf = (run: RunContext | undefined, id: string): Pick<CheckCardProps, 'foreignItem' | 'kind' | 'leftOpen' | 'steps' | 'tricks'> => {
  const { foreignItems, itemKinds, leftOpen, steps, tricks }: RunContext = run ?? {};
  return {
    foreignItem: foreignItems?.get(id),
    kind: itemKinds?.get(id),
    leftOpen: leftOpen?.has(id),
    steps: steps?.get(id),
    tricks: tricks?.get(id),
  };
};

export { runMarksOf };
