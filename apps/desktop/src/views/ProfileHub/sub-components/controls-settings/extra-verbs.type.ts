/* @layer renderer-components @kind types */
import type { InputBinding } from '@rotp/game-data';
import type { ExtraVerb } from '@rotp/input-mapping';

type ExtraVerbBindings = Partial<Record<ExtraVerb, InputBinding>>;

export type { ExtraVerbBindings };
