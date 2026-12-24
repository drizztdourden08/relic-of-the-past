/* @layer renderer-components @kind types */
import type { HiddenPart, SampleValues, ShownParts } from '@app/hud-layout-editing/hidden-part';

interface HiddenPartActionsProps {
  part: HiddenPart;
  shown: ShownParts;
  onSetValues: (values: SampleValues) => void;
}

export type { HiddenPartActionsProps };
