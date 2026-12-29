/* @layer renderer-components @kind types */
import type { StudioProps } from '../behavior/light-studio.type';

interface StudioEditorProps extends StudioProps {
  onReadAgain: () => void;
}

interface EditorBarInput extends StudioEditorProps {
  isDirty: boolean;
  save: () => Promise<boolean>;
}

export type { EditorBarInput, StudioEditorProps };
