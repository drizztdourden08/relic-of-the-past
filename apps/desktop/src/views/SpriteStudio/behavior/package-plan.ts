/* @layer renderer-components @kind logic */
import type { PackagePlan } from '@rotp/packs';
import type { StudioPack } from '../SpriteStudio.type';

type PlanRow = { key: string; packId: string; target: string; allowed: boolean };

const packagePlan = (rows: readonly PlanRow[], checked: ReadonlySet<string>, packs: readonly StudioPack[]): PackagePlan => {
  const picks = rows.filter((row) => row.allowed && checked.has(row.key)).map(({ packId, target }) => ({ packId, target }));
  const targets = [...new Set(picks.map((pick) => pick.target))];
  const clashes = targets
    .map((target) => ({ target, packIds: picks.filter((pick) => pick.target === target).map((pick) => pick.packId) }))
    .filter((clash) => clash.packIds.length > 1);
  const used = packs.filter((pack) => picks.some((pick) => pick.packId === pack.id));
  const refusedIds = new Set(rows.filter((row) => !row.allowed).map((row) => row.packId));
  return {
    picks,
    clashes,
    credits: used.filter((pack) => pack.origin !== 'mine').map((pack) => ({ name: pack.author, license: pack.license })),
    refused: [...refusedIds].map((packId) => ({ packId, reason: 'license' })),
  };
};

export { packagePlan };
