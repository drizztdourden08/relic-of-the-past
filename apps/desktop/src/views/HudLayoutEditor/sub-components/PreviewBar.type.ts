/* @layer renderer-components @kind types */
import type { EditorPreview } from '@app/hud-layout-editing/preview';

interface PreviewBarProps {
  preview: EditorPreview;
  ground: string;
  onGroundChange: (file: string) => void;
}

export type { PreviewBarProps };
