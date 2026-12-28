/* @layer renderer-components @kind types */
import type { LayoutPlace } from '@app/hud-layout-editing/place-name';
import type { ShipAddition, ShipRow } from '../../behavior/ship-list.type';

interface ShipFixes {
  needsCopy: boolean;
  goTo: (place: LayoutPlace) => void;
  add: (addition: ShipAddition) => void;
}

interface ShipCheckListProps {
  rows: readonly ShipRow[];
  fixes: ShipFixes;
}

interface ShipFixButtonProps {
  row: ShipRow;
  fixes: ShipFixes;
}

export type { ShipCheckListProps, ShipFixButtonProps };
