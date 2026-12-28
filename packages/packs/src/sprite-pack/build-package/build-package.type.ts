/* @layer shared-storage @kind types */
type PackagePick = { packId: string; target: string };

type PackageClash = { target: string; packIds: string[] };

type PackageCredit = { name: string; license: string };

type PackageRefusal = { packId: string; reason: 'license' };

type PackagePlan = {
  picks: PackagePick[];
  clashes: PackageClash[];
  credits: PackageCredit[];
  refused: PackageRefusal[];
};

export type { PackageClash, PackageCredit, PackagePick, PackagePlan, PackageRefusal };
