/* @layer renderer-components @kind types */
import type { ShipAddition, ShipPlace, ShipRow } from '../../ship-list';

interface ShipFixes {
  goTo: (place: ShipPlace) => void;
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
