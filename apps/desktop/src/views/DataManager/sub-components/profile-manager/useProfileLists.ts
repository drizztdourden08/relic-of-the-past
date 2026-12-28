/* @layer renderer-components @kind hook */
import { useState, useEffect, useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { useInstalledKind } from '@app/hooks/useInstalledKind';
import { readConfig } from '../../../../storage/profile-store';
import { listSelectableSets } from '../../../../storage/languages-store';
import type { SelectableSet } from '../../../../storage/languages-store/selectable-set.type';
import { listMsuPacks } from '../../../../storage/msu-store';
import { useJapaneseGraphicsStore } from '../../../../stores/japanese-graphics-store';
import type { ProfileLanguage } from '../profile-language.type';
import { profileLanguagesOf } from './profile-languages-of';

const useProfileLists = (creating: boolean, selected: string | null) => {
  const t = useT();
  const [sets, setSets] = useState<SelectableSet[]>([]);
  const [msuPacks, setMsuPacks] = useState<Array<{ name: string }>>([]);
  const [settings, setSettings] = useState<Record<string, unknown> | null>(null);
  const japaneseFont = useJapaneseGraphicsStore((state) => state.fontImported);
  const { packFor } = useInstalledKind('language', null);

  useEffect(() => {
    void listSelectableSets().then(setSets);
    void listMsuPacks().then(setMsuPacks);
  }, [creating, packFor]);

  useEffect(() => {
    if (!selected) { setSettings(null); return; }
    void readConfig(selected).then(setSettings);
  }, [selected]);

  const languages = useMemo<ProfileLanguage[]>(
    () => profileLanguagesOf(sets, { isInstalled: (id) => packFor(id) !== null, japaneseFont }, t),
    [sets, packFor, japaneseFont, t],
  );

  return { languages, msuPacks, settings };
};

export { useProfileLists };
