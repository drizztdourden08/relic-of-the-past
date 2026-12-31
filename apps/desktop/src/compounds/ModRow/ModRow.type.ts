/* @layer renderer-components @kind types */
interface ModRowProps {
  name: string;
  byline: string;
  level: string;
  levelNote: string;
  description: string;
  adds: string | null;
  stop: string | null;
  on: boolean;
  disabled: boolean;
  onChange: (on: boolean) => void;
  switchLabel: string;
}

export type { ModRowProps };
