/* @layer renderer-hooks @kind hook */
import { useCallback } from 'react';
import { getPlatform } from '@drizztdourden08/brock-react';
import { copyRefusal } from '@rotp/hub-contracts';
import { SpritePackError } from '@rotp/packs';
import { useInstalledKind } from '@app/hooks/useInstalledKind';
import { LocalizedError } from '@app/storage/localized-error';
import { addSpritePack, keepSpritePack, newSpritePack, readSpritePacks } from '@app/storage/sprite-packs-store';
import { useSpriteStudioStore } from '@app/stores/sprite-studio-store';
import { inTurn } from '../in-turn';
import { packageContent } from '../package-content';
import { packsOfRequest } from '../packs-of-request';
import { savePackFile } from '../save-pack-file';
import { RSPR_FILE } from '../sprite-pack-host.constants';
import type { StudioExportRequest, StudioPackageRequest } from '../sprite-pack-host.type';
import { withPreviews } from '../with-previews';
import { useStudioTask } from './useStudioTask';

const useStudioFiles = () => {
  const run = useStudioTask();
  const { packFor } = useInstalledKind('sprites', null);

  const importPack = useCallback(() => run(async () => {
    const picked = await getPlatform().filePicker.pickFile({ extensions: [RSPR_FILE], anyType: 'mobile' });
    if (!picked) return null;
    const { id } = await inTurn(() => addSpritePack(picked.bytes));
    return id;
  }, null), [run]);

  const exportPack = useCallback((request: StudioExportRequest) => run(() => inTurn(async () => {
    const { packId, previews, name, author, version, license, description } = request;
    const [stored] = await readSpritePacks([packId]);
    if (!stored) throw new SpritePackError('missing', packId);
    const installed = packFor(packId);
    const refusal = installed ? copyRefusal(installed.origin.license) : null;
    if (refusal) throw new LocalizedError(refusal);
    const facts = installed ? {} : { name, author, version, license, description };
    const content = withPreviews({ ...stored.content, manifest: { ...stored.content.manifest, ...facts } }, previews);
    if (!(await savePackFile(content))) return false;
    if (!installed) await keepSpritePack(packId, content);
    useSpriteStudioStore.getState().setEdited(packId, false);
    return true;
  }), false), [packFor, run]);

  const makePackage = useCallback((request: StudioPackageRequest) => run(() => inTurn(async () => {
    const packs = await readSpritePacks(packsOfRequest(request));
    const id = await newSpritePack(packageContent(packs, request));
    useSpriteStudioStore.getState().setEdited(id, true);
    return true;
  }), false), [run]);

  return { importPack, exportPack, makePackage };
};

export { useStudioFiles };
