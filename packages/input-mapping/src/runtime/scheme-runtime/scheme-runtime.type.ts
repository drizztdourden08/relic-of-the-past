/* @layer renderer-lib @kind types */
import type { ControlSchemeId } from '@rotp/features';
import type { InputSample } from '../../scheme/binding-pressed.type';
import type { FunctionMask } from '../../scheme/function-mask/function-mask.type';
import type {
  ButtonMapping, PauseEvent, CoreBindings, InputBinding, ModernBindings, ModernScheme,
} from '@rotp/game-data';

interface MenuReading {
  sample: InputSample;
  lens: ModernBindings | null;
  fresh: boolean;
  others: readonly InputBinding[];
}

type MenuReader = (reading: MenuReading) => void;

interface MenuSink {
  open: boolean;
  capturing: boolean;
  reader: MenuReader | null;
  push: (events: PauseEvent[]) => void;
}

interface ReleaseHold {
  pressed: FunctionMask | null;
  mask: number | null;
  keepDpad: boolean;
}

interface SchemeRuntime {
  scheme: ControlSchemeId;
  bindings: ModernBindings | null;
  everyBinding: ModernBindings | null;
  hasOneItem: boolean;
  core: CoreBindings | null;
  mappings: readonly ButtonMapping[];
  assignments: ModernScheme;
  mapOnSelect: boolean;
  menuSink: MenuSink;
  prev: FunctionMask;
  reseedPrev: boolean;
  releaseHold: ReleaseHold | null;
}

type SchemeBindingsListener = (bindings: ModernBindings | null) => void;

export type { MenuReader, MenuReading, SchemeBindingsListener, SchemeRuntime };
