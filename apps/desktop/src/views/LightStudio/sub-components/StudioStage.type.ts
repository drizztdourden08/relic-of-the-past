/* @layer renderer-components @kind types */
import type { StudioProps } from '../behavior/light-studio.type';

interface StudioStageProps extends StudioProps {
  onSave: () => void;
}

export type { StudioStageProps };
