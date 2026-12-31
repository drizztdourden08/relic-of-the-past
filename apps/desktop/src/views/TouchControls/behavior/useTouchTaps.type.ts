/* @layer renderer-app @kind types */
import type { PointerEvent } from 'react';

interface TouchTapping {
  begin: (event: PointerEvent<HTMLElement>) => boolean;
  end: (event: PointerEvent<HTMLElement>) => boolean;
  clear: () => void;
}

export type { TouchTapping };
