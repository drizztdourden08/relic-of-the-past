/* @layer shared-storage @kind logic */
import { SPRITE_PACK_FILES, SPRITE_PACK_FORMAT, SPRITE_PACK_FORMAT_VERSION } from '@rotp/hub-contracts';
import type { SpriteReplacement } from '@rotp/hub-contracts';
import type { OrderedSpritePack } from '../build-table/build-table.type';
import { creditOfSprite } from '../check/credit-of-sprite';
import type { SpritePackContent } from '../sprite-pack.type';
import type { PackagePick, PackageRequest, PackageResult } from './build-package.type';
import { planPackage } from './plan-package';

type Carried = { sprite: SpriteReplacement; sheet: Uint8Array | null };

const carry = (packs: readonly OrderedSpritePack[], { packId, target }: PackagePick): Carried[] => {
  const content = packs.find((pack) => pack.packId === packId)?.content;
  const source = content?.manifest.replacements.find((replacement) => replacement.target === target);
  if (!content || !source) return [];
  const credit = creditOfSprite(content.manifest, source);
  const sheet = source.sheet === undefined ? null : content.sheets[source.sheet] ?? null;
  if (!sheet) return [{ sprite: { target, cells: [], palettes: source.palettes, credit }, sheet }];
  return [{ sprite: { ...source, sheet: `${SPRITE_PACK_FILES.sheets}${target}.png`, credit }, sheet }];
};

const creditLine = ({ target, credit }: SpriteReplacement): string =>
  `${target}: ${credit?.name ?? ''}, ${credit?.pack ?? ''}, ${credit?.license ?? ''}`;

const buildPackage = (request: PackageRequest): PackageResult => {
  const plan = planPackage(request);
  if (plan.clashes.length > 0) return { ok: false, plan };
  const carried = plan.picks.flatMap((pick) => carry(request.packs, pick));
  const replacements = carried.map(({ sprite }) => sprite);
  const sheets = carried.flatMap(({ sprite, sheet }) => (sprite.sheet !== undefined && sheet ? [[sprite.sheet, sheet] as const] : []));
  const content: SpritePackContent = {
    manifest: {
      ...request.meta,
      format: SPRITE_PACK_FORMAT,
      formatVersion: SPRITE_PACK_FORMAT_VERSION,
      replacements,
      roomPatches: [],
      previews: [],
    },
    sheets: Object.fromEntries(sheets),
    previews: {},
    licenseText: replacements.map(creditLine).join('\n'),
  };
  return { ok: true, plan, content };
};

export { buildPackage };
