/* @layer renderer-components @kind types */
interface FlyingTileCard<T extends string> {
  value: T;
  label: string;
  level: string;
  marks: number;
  rows: readonly string[];
}

interface FlyingTilesPickerProps<T extends string> {
  label: string;
  cards: readonly FlyingTileCard<T>[];
  chosen: readonly T[];
  several?: boolean;
  disabled?: boolean;
  onPick: (value: T) => void;
}

interface FlyingTilesCardProps<T extends string> {
  card: FlyingTileCard<T>;
  chosen: boolean;
  several: boolean;
  tabbable: boolean;
  disabled: boolean;
  onPick: (value: T) => void;
}

interface LevelMarksProps {
  marks: number;
}

interface LevelLegendProps {
  levels: readonly { level: string; marks: number }[];
}

interface CardArrowsParams<T extends string> {
  values: readonly T[];
  several: boolean;
  onPick: (value: T) => void;
}

export type { CardArrowsParams, FlyingTileCard, FlyingTilesCardProps, FlyingTilesPickerProps, LevelLegendProps, LevelMarksProps };
