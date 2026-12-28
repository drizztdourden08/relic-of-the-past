/* @layer renderer-components @kind types */
type PackageRow = {
  key: string;
  packId: string;
  packName: string;
  target: string;
  name: string;
  building: boolean;
  tiles: number;
  allowed: boolean;
};

type RowContent = Pick<PackageRow, 'target' | 'building' | 'tiles'>;

export type { PackageRow, RowContent };
