/* @layer renderer-app @kind types */
import type { CSSProperties, RefObject } from 'react';
import type { BoxProps } from '@drizztdourden08/tessera/primitives';

type BoxValues = CSSProperties & Readonly<Partial<Record<`--${string}`, string | number>>>;

interface ValueBoxProps extends Omit<BoxProps, 'style'> {
  ref?: RefObject<HTMLElement | null>;
  values: BoxValues;
}

export type { BoxValues, ValueBoxProps };
