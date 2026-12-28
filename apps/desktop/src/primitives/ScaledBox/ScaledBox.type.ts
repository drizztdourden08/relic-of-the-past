/* @layer renderer-app @kind types */
import type { ReactNode, Ref } from 'react';

interface ScaledBoxProps { ref?: Ref<HTMLElement>; scale: number; children: ReactNode }

export type { ScaledBoxProps };
