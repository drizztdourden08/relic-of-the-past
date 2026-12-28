/* @layer shared-storage @kind types */
import type { SpritePackMeta, SpriteReplacement } from '@rotp/hub-contracts';
import type { OrderedSpritePack } from '../build-table/build-table.type';
import type { SpritePackContent } from '../sprite-pack.type';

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

type PackageInput = {
  packs: readonly OrderedSpritePack[];
  answers?: readonly PackagePick[];
  targets?: readonly string[];
};

type PackageResult = { ok: true; plan: PackagePlan; content: SpritePackContent } | { ok: false; plan: PackagePlan };

type PackageRequest = PackageInput & { meta: SpritePackMeta };

type Carried = { sprite: SpriteReplacement; sheet: Uint8Array | null };

export type {
  Carried, PackageClash, PackageCredit, PackageInput, PackagePick, PackagePlan, PackageRefusal, PackageRequest,
  PackageResult,
};
