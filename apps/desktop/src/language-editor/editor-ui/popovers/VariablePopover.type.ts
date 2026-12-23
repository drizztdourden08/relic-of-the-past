/* @layer renderer-components @kind types */
import type { RefCasing, Token, LegacyVariable as Variable } from '@rotp/languages';

type NameShape = { form: string; casing: RefCasing | null };

type ShapeOption = { id: string; label: string };

type VariablePopoverProps = {
  label: string;
  language: string;
  variables: Variable[];
  onInsert: (tokens: Token[]) => void;
};

type NameShapePickerProps = {
  label: string;
  options: ShapeOption[];
  active: string;
  onPick: (id: string) => void;
};

type ShapeButtonProps = {
  option: ShapeOption;
  active: boolean;
  onPick: (id: string) => void;
};

export type { NameShape, NameShapePickerProps, ShapeButtonProps, ShapeOption, VariablePopoverProps };
