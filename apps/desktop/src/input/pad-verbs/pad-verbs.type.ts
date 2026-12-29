/* @layer renderer-lib @kind types */
import type { ButtonIcon, InputBinding } from '@rotp/game-data';
import type { CoreVerb } from '@rotp/input-mapping';

type PadVerb = Extract<CoreVerb, 'confirm' | 'cancel' | 'prevScreen' | 'nextScreen'>;

interface VerbControl {
  binding: InputBinding;
  icon: ButtonIcon | null;
}

export type { PadVerb, VerbControl };
