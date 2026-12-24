/* @layer renderer-components @kind logic */
import type { ReactNode } from 'react';

const hintOf = (hint: ReactNode, readOnly: boolean, derivedFrom: string | undefined): ReactNode =>
  hint ?? (readOnly ? derivedFrom : undefined);

export { hintOf };
