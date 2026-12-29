/* @layer renderer-app @kind types */
import type { PadVerb } from '@app/input/pad-verbs';

interface VerbPress {
  verbs: readonly PadVerb[];
  holdMs?: number;
  isOn: boolean;
  onPress: () => void;
}

export type { VerbPress };
