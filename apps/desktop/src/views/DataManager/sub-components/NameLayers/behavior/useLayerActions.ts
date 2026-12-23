/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { getPlatform, useT } from '@drizztdourden08/brock-react';
import { GAME_ROM_LANGUAGE } from '@rotp/asset-extraction';
import { RNAMES_EXTENSION, setWithPackNames } from '@rotp/languages';
import { extractAssets } from '@app/storage/assets-store';
import { duplicateLanguageSet, getLanguageSet, listLanguageSets, saveLanguageSet } from '@app/storage/languages-store';
import { exportNamesPack } from '@app/storage/names-packs-store';
import { updateProfile } from '@app/storage/profile-store';
import { usePackWork } from '../../pack-work';
import type { LayerActionsParams } from '../NameLayers.type';
import { readPacks } from './read-packs';

const freeSetId = (taken: ReadonlySet<string>, stem: string): string => {
  let n = 1;
  while (taken.has(`${stem}-names-${n}`)) n += 1;
  return `${stem}-names-${n}`;
};

const useLayerActions = ({ packId, profile, order, onSetCreated }: LayerActionsParams) => {
  const t = useT();
  const { busy, status, run } = usePackWork();

  const apply = useCallback(() => run(async () => {
    if (!profile) return null;
    await updateProfile(profile.id, { namePacks: [...order] });
    const baked = await extractAssets(profile.romFile);
    return baked.success ? t('data-manager:name-layers.applied', { name: profile.name }) : t('data-manager:name-layers.apply-failed');
  }), [run, profile, order, t]);

  const switchOff = useCallback(() => run(async () => {
    if (!profile) return null;
    await updateProfile(profile.id, { namePacks: (profile.namePacks ?? []).filter((id) => id !== packId) });
    const baked = await extractAssets(profile.romFile);
    return baked.success ? t('data-manager:name-layers.switched-off', { name: profile.name }) : t('data-manager:name-layers.apply-failed');
  }), [run, profile, packId, t]);

  const copyToSet = useCallback(() => run(async () => {
    const sourceId = profile?.language ?? GAME_ROM_LANGUAGE;
    const source = await getLanguageSet(sourceId);
    if (!source) return null;
    const taken = new Set((await listLanguageSets()).map((one) => one.id));
    const id = freeSetId(taken, sourceId);
    const name = t('data-manager:name-layers.copy-name', { name: source.name });
    const copy = await duplicateLanguageSet(sourceId, id, name);
    await saveLanguageSet(setWithPackNames(copy, await readPacks(order)));
    await onSetCreated();
    return t('data-manager:name-layers.copied', { name });
  }), [run, profile, order, onSetCreated, t]);

  const exportPack = useCallback(() => run(async () => {
    const name = `${packId}.${RNAMES_EXTENSION}`;
    const bytes = await exportNamesPack(packId);
    const result = await getPlatform().filePicker.saveFile({ name, bytes, extensions: [RNAMES_EXTENSION] });
    return result.saved ? t('data-manager:name-layers.exported', { name: result.name ?? name }) : result.error ?? null;
  }), [run, packId, t]);

  return { busy, status, apply, switchOff, copyToSet, exportPack };
};

export { useLayerActions };
