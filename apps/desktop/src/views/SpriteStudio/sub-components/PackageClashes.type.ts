/* @layer renderer-components @kind types */
import type { PackageClash } from '@rotp/packs';

type PackageClashesProps = {
  clashes: readonly PackageClash[];
  nameOf: (target: string) => string;
  packNameOf: (packId: string) => string;
  onKeep: (target: string, packId: string) => void;
};

export type { PackageClashesProps };
