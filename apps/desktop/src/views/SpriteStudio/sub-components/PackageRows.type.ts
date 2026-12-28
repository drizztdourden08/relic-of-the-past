/* @layer renderer-components @kind types */
import type { PackageRow } from '../behavior/package-rows.type';

type PackageRowsProps = {
  rows: readonly PackageRow[];
  checked: ReadonlySet<string>;
  onToggle: (key: string, on: boolean) => void;
};

export type { PackageRowsProps };
