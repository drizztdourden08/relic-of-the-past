/* @layer renderer-components @kind types */
interface SettingFieldProps {
  label: string;
  value: unknown;
  onChange: (next: unknown) => void;
}

export type { SettingFieldProps };
