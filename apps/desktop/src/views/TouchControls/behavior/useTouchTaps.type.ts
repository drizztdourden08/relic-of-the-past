/* @layer renderer-app @kind types */
import type { PointerEvent } from 'react';

interface TouchTapping {
  begin: (event: PointerEvent<HTMLElement>, isOnButton: boolean) => boolean;
  end: (event: PointerEvent<HTMLElement>) => boolean;
  clear: () => void;
}

export type { TouchTapping };
