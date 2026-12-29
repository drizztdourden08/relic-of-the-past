/* @layer renderer-components @kind types */
import type { ButtonProps } from '@drizztdourden08/tessera/primitives';
import type { VerbControl } from '@app/input/pad-verbs';

interface PadButtonProps extends Pick<ButtonProps, 'variant' | 'size' | 'autoFocus' | 'disabled' | 'className' | 'onClick'> {
  label: string;
  controls: readonly VerbControl[];
  isHeld?: boolean;
}

export type { PadButtonProps };
