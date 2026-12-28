/* @layer shared-storage @kind logic */
import { copyRefusal } from '@rotp/hub-contracts';
import type { OrderedSpritePack } from '../build-table/build-table.type';
import { creditOfSprite } from '../check/credit-of-sprite';
import type { PackageCredit, PackageInput, PackagePick, PackagePlan } from './build-package.type';

const holdersOf = (packs: readonly OrderedSpritePack[], target: string): string[] =>
  packs.filter(({ content }) => content.manifest.replacements.some((sprite) => sprite.target === target)).map(({ packId }) => packId);

const creditsOf = (packs: readonly OrderedSpritePack[], picks: readonly PackagePick[]): PackageCredit[] => {
  const credits = picks.flatMap(({ packId, target }) => {
    const manifest = packs.find((pack) => pack.packId === packId)?.content.manifest;
    const sprite = manifest?.replacements.find((replacement) => replacement.target === target);
    return manifest && sprite ? [creditOfSprite(manifest, sprite)] : [];
  });
  const seen = new Map(credits.map(({ name, license }) => [`${name}\n${license}`, { name, license }]));
  return [...seen.values()];
};

const planPackage = ({ packs, answers = [], targets }: PackageInput): PackagePlan => {
  const refused = packs.filter(({ content }) => copyRefusal(content.manifest.license) !== null);
  const open = packs.filter((pack) => !refused.includes(pack));
  const held = open.flatMap(({ content }) => content.manifest.replacements.map((sprite) => sprite.target));
  const wanted = [...new Set(targets ?? held)].filter((target) => held.includes(target));

  const plan: PackagePlan = { picks: [], clashes: [], credits: [], refused: refused.map(({ packId }) => ({ packId, reason: 'license' })) };
  for (const target of wanted) {
    const packIds = holdersOf(open, target);
    const answer = answers.find((pick) => pick.target === target && packIds.includes(pick.packId));
    const packId = answer?.packId ?? (packIds.length === 1 ? packIds[0] : undefined);
    if (packId === undefined) plan.clashes.push({ target, packIds });
    else plan.picks.push({ packId, target });
  }
  return { ...plan, credits: creditsOf(open, plan.picks) };
};

export { planPackage };
