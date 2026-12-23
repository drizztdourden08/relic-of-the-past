/* @layer shared-game @kind logic */
import type { NameBakeOptions, SetBakeInput } from './compile.type';
import { fitWarnings } from './fit-warnings';

const nameOptionsOf = (input: SetBakeInput, onWarn: (message: string) => void): NameBakeOptions => ({
  ...(input.namePacks ? { namePacks: input.namePacks } : {}),
  onReport: (report) => {
    for (const warning of fitWarnings(input.set.id, report)) onWarn(warning);
  },
});

export { nameOptionsOf };
