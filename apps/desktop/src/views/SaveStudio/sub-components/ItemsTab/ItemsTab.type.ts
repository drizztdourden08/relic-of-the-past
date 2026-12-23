/* @layer renderer-components @kind types */
import type { NewChange, SaveField, SaveWarning } from '@rotp/game-core';
import type { InventoryView, SlotSpec } from '@app/compounds/InventoryEditor';

type FieldTarget = readonly [field: SaveField, value: number];

interface MenuPoint {
  x: number;
  y: number;
}

interface MenuTier {
  value: number;
  label: string;
  held: boolean;
  disabled?: boolean;
}

interface OpenMenu {
  spec: SlotSpec;
  point: MenuPoint;
}

interface EditProps {
  block: Uint8Array;
  readOnly: boolean;
  change: (change: NewChange) => void;
}

interface DraftInventoryProps extends EditProps {
  warnings: readonly SaveWarning[];
  spritesBase: string;
  focus: string | null;
}

interface TierMenuProps {
  menu: OpenMenu;
  view: InventoryView;
  onPick: (spec: SlotSpec, value: number) => void;
  onClose: () => void;
}

interface CounterRowProps extends EditProps {
  fieldId: string;
  unit?: number;
  step?: number;
  min?: number;
  max?: number;
  suffix?: string;
  label?: string;
}

interface RangeCalloutsProps {
  warnings: readonly SaveWarning[];
  readOnly: boolean;
  change: (change: NewChange) => void;
}

export type {
  CounterRowProps, DraftInventoryProps, EditProps, FieldTarget, MenuPoint, MenuTier, OpenMenu, RangeCalloutsProps, TierMenuProps,
};
