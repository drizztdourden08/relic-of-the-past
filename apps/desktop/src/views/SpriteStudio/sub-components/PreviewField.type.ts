/* @layer renderer-components @kind types */
import type { StudioPreview } from '../SpriteStudio.type';

type PreviewFieldProps = {
  previews: readonly StudioPreview[];
  full: boolean;
  onAdd: () => void;
  onRemove: (name: string) => void;
};

export type { PreviewFieldProps };
