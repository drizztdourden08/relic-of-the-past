/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { basedOnOfPack } from '@rotp/hub-contracts';
import type { HudLayout } from '@rotp/hud';
import { getHudPack, hudPackIdOfLayout } from '@rotp/packs';
import { LocalizedError } from '@app/storage/localized-error';
import { platformFiles } from '@app/storage/platform-files';
import type { CopySource } from './copy-source.type';
import { installedHud } from './installed-hud';

const copySourceOf = async (layout: HudLayout): Promise<CopySource | null> => {
  const id = hudPackIdOfLayout(layout.id);
  if (id === null) return null;
  const installed = await installedHud(id);
  const pack = await getHudPack(platformFiles(), id);
  if (installed) return { license: installed.origin.license, credit: pack?.summary.basedOn ?? basedOnOfPack(installed) };
  if (!pack) throw new LocalizedError(msg('hud-editor:packs.problem.missing'));
  const { name, author, license, version, basedOn } = pack.summary;
  return { license, credit: basedOn ?? { itemId: id, name, author, license, semver: version } };
};

export { copySourceOf };
