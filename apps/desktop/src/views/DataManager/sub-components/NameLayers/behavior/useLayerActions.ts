/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { linkForPacks, setWithPackNames } from '@rotp/languages';
import { playedLanguage } from '@app/profiles/played-language';
import { duplicateLanguageSet, getLanguageSet, listLanguageSets, saveLanguageSet } from '@app/storage/languages-store';
import { setProfilePacks } from '@app/storage/names-packs-store';
import { usePackWork } from '../../pack-work';
import type { LayerActionsParams } from '../NameLayers.type';
import { readPacks } from './read-packs';

const freeSetId = (taken: ReadonlySet<string>, stem: string): string => {
  let n = 1;
  while (taken.has(`${stem}-names-${n}`)) n += 1;
  return `${stem}-names-${n}`;
};

const useLayerActions = ({ profile, order, onSetCreated }: LayerActionsParams) => {
  const t = useT();
  const { busy, status, run } = usePackWork();

  const apply = useCallback(() => run(async () => {
    if (!profile) return null;
    const built = await setProfilePacks([{ profile, namePacks: [...order] }]);
    return built ? t('data-manager:name-layers.applied', { name: profile.name }) : t('data-manager:name-layers.apply-failed');
  }), [run, profile, order, t]);

  const copyToSet = useCallback(() => run(async () => {
    const sourceId = playedLanguage(profile?.language);
    const source = await getLanguageSet(sourceId);
    if (!source) return null;
    const taken = new Set((await listLanguageSets()).map((one) => one.id));
    const id = freeSetId(taken, sourceId);
    const name = t('data-manager:name-layers.copy-name', { name: source.name });
    const copy = await duplicateLanguageSet(sourceId, id, name);
    const packs = await readPacks(order);
    await saveLanguageSet(setWithPackNames(linkForPacks(copy, packs), packs));
    await onSetCreated();
    return t('data-manager:name-layers.copied', { name });
  }), [run, profile, order, onSetCreated, t]);

  return { busy, status, apply, copyToSet };
};

export { useLayerActions };
