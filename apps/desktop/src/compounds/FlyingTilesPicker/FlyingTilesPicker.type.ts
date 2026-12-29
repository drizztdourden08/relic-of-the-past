/* @layer renderer-components @kind types */
import type { FlyingTileMark } from '@app/compounds/FlyingTilePicture';

interface FlyingTilesOption<T extends string> {
  value: T;
  label: string;
  hint?: string;
  cells: readonly FlyingTileMark[];
}

interface FlyingTilesPickerProps<T extends string> {
  label: string;
  value: T;
  options: readonly FlyingTilesOption<T>[];
  disabled?: boolean;
  onChange: (value: T) => void;
}

interface FlyingTilesCardProps<T extends string> {
  option: FlyingTilesOption<T>;
  selected: boolean;
  disabled: boolean;
  onChange: (value: T) => void;
}

interface ArrowPickParams<T extends string> {
  values: readonly T[];
  value: T;
  onChange: (value: T) => void;
}

export type { ArrowPickParams, FlyingTilesCardProps, FlyingTilesOption, FlyingTilesPickerProps };
