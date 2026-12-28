/* @layer renderer-components @kind types */
import type { KeyboardSize } from '@drizztdourden08/tessera/composites';

interface KeyboardDrawingProps {
  used: readonly string[];
  pressed: readonly string[];
  label: string;
  block?: KeyboardSize;
  className?: string;
}

interface KeySetProps { used: readonly string[]; pressed: readonly string[] }

interface OtherKeysProps { codes: readonly string[] }

export type { KeyboardDrawingProps, KeySetProps, OtherKeysProps };
