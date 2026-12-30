/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { PressableProps } from '@drizztdourden08/tessera/primitives';

interface CardButtonProps extends Omit<PressableProps, 'children' | 'className' | 'name'> {
  name: string;
  picture: ReactNode;
  children?: ReactNode;
}

export type { CardButtonProps };
