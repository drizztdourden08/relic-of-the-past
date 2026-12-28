/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { getRoomPatch } from '@rotp/game-data';
import { copyRefusal } from '@rotp/hub-contracts';
import { buildPackage } from '@rotp/packs';
import type { OrderedSpritePack, PackagePick, SpritePackContent } from '@rotp/packs';
import { LocalizedError } from '@app/storage/localized-error';
import { FIRST_VERSION } from './sprite-pack-host.constants';
import type { StudioPackageRequest } from './sprite-pack-host.type';
import { withPreviews } from './with-previews';

const holderOf = (packs: readonly OrderedSpritePack[], { packId, target }: PackagePick): OrderedSpritePack | undefined =>
  packs.find(({ packId: id, content: { manifest } }) =>
    id === packId && manifest.roomPatches.includes(target) && copyRefusal(manifest.license) === null);

const packageContent = (packs: readonly OrderedSpritePack[], request: StudioPackageRequest): SpritePackContent => {
  const { name, author, license, previews, picks } = request;
  const answers = picks.filter(({ target }) => getRoomPatch(target) === undefined);
  const buildings = picks.flatMap((pick) => {
    const manifest = holderOf(packs, pick)?.content.manifest;
    return manifest ? [{ id: pick.target, line: `${pick.target}: ${manifest.author}, ${manifest.name}, ${manifest.license}` }] : [];
  });
  const meta = { id: '', name, author, version: FIRST_VERSION, license, description: '' };
  const made = buildPackage({ packs, answers, targets: [...new Set(answers.map(({ target }) => target))], meta });
  if (!made.ok) throw new LocalizedError(msg('sprite-packs:refusal.repeated-target'));
  const { manifest, licenseText, ...content } = made.content;
  return withPreviews({
    ...content,
    manifest: { ...manifest, roomPatches: [...new Set(buildings.map(({ id }) => id))] },
    licenseText: [licenseText ?? '', ...buildings.map(({ line }) => line)].filter((line) => line !== '').join('\n'),
  }, previews);
};

export { packageContent };
