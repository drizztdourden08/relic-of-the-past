/* @layer renderer-components @kind types */
import type { ReactNode, RefObject } from 'react';

interface FitBoxProps { children: ReactNode; limit?: number; className?: string }

interface BoxFit {
  roomRef: RefObject<HTMLElement | null>;
  drawnRef: RefObject<HTMLElement | null>;
  scale: number;
}

export type { BoxFit, FitBoxProps };
