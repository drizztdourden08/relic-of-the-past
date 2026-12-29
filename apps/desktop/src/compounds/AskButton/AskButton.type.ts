/* @layer renderer-components @kind types */
interface AskButtonProps {
  label: string;
  title: string;
  message: string;
  onConfirm: () => void;
}

export type { AskButtonProps };
