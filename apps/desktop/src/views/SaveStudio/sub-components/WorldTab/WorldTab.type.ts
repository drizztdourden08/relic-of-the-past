/* @layer renderer-components @kind types */
import type { FieldEditProps } from '../../behavior/studio-tab.type';

interface WorldFieldProps extends FieldEditProps {
  fieldId: string;
}

interface WorldCountProps extends WorldFieldProps {
  hint?: string;
}

export type { WorldCountProps, WorldFieldProps };
