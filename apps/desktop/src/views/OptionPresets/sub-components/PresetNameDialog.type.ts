/* @layer renderer-components @kind types */
interface PresetNameDialogProps {
  title: string;
  message: string;
  start: string;
  onName: (name: string) => void;
  onCancel: () => void;
}

export type { PresetNameDialogProps };
