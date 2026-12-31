/* @layer renderer-components @kind logic */
import type { RunContext } from '@rotp/game-data';
import type { CheckCardProps } from '../ChecksTracker.type';

const runMarksOf = (run: RunContext | undefined, id: string): Pick<CheckCardProps, 'foreignItem' | 'kind' | 'leftOpen' | 'tricks'> => ({
  foreignItem: run?.foreignItems?.get(id),
  kind: run?.itemKinds?.get(id),
  leftOpen: run?.leftOpen?.has(id),
  tricks: run?.tricks?.get(id),
});

export { runMarksOf };
