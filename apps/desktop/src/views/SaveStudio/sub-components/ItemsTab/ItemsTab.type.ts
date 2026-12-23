/* @layer renderer-components @kind types */
import type { SaveField, SaveWarning } from '@rotp/game-core';
import type { InventoryView, SlotSpec } from '@app/compounds/InventoryEditor';
import type { FieldEditProps } from '../../behavior/studio-tab.type';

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

interface DraftInventoryProps extends FieldEditProps {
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

interface CounterRowProps extends FieldEditProps {
  fieldId: string;
  unit?: number;
  step?: number;
  min?: number;
  max?: number;
  suffix?: string;
  label?: string;
}

export type {
  CounterRowProps, DraftInventoryProps, FieldTarget, MenuPoint, MenuTier, OpenMenu, TierMenuProps,
};
