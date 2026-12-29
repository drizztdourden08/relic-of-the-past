/* @layer renderer-components @kind types */
import type { PickedPart, StudioProps } from '../behavior/light-studio.type';

interface PartPanelProps extends StudioProps {
  picked: PickedPart;
}

export type { PartPanelProps };
