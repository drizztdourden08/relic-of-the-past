/* @layer shared-input @kind types */
import type { SdlAxisName, SdlButtonName, CoreBindings } from '@rotp/game-data';

type ExtraVerb =
  | 'quickMenu' | 'triggerLeft' | 'triggerRight' | 'faceTop' | 'faceLeft'
  | 'quickUp' | 'quickDown' | 'quickLeft' | 'quickRight';

type CoreVerb = Exclude<keyof CoreBindings, ExtraVerb>;

interface AxisPosition {
  readonly axis: SdlAxisName;
  readonly direction: '+' | '-';
}

type CorePosition = SdlButtonName | AxisPosition;

export type { AxisPosition, CorePosition, CoreVerb, ExtraVerb };
