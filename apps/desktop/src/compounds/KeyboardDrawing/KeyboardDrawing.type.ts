/* @layer renderer-components @kind types */
import type { KeyboardSize } from '@drizztdourden08/tessera/composites';
import type { ShortcutKey } from '@drizztdourden08/tessera/primitives';

interface KeyboardDrawingProps {
  used: readonly string[];
  pressed: readonly string[];
  label: string;
  block?: KeyboardSize;
  className?: string;
}

interface KeySetProps { used: readonly string[]; pressed: readonly string[] }

interface KeyBlockProps { size: KeyboardSize; pressed: readonly string[] }

interface KeyGridProps { codes: readonly string[]; pressed: readonly string[] }

interface KeyCapProps { cap: ShortcutKey; held: boolean }

interface OtherKeysProps { codes: readonly string[] }

export type { KeyBlockProps, KeyboardDrawingProps, KeyCapProps, KeyGridProps, KeySetProps, OtherKeysProps };
