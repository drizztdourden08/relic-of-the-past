/* @layer renderer-components @kind types */
interface StudioEditorProps {
  onReadAgain: () => void;
}

interface EditorBarInput extends StudioEditorProps {
  isDirty: boolean;
  save: () => Promise<boolean>;
}

export type { EditorBarInput, StudioEditorProps };
