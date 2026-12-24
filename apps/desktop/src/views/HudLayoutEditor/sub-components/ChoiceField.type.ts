/* @layer renderer-components @kind types */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';

interface ChoiceFieldProps<T extends string> {
  label: string;
  value: T;
  labels: Readonly<Record<T, MessageKey>>;
  onChange: (next: T) => void;
}

export type { ChoiceFieldProps };
