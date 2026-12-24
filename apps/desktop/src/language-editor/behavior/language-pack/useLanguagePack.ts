/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { GAME_ROM_LANGUAGE } from '@rotp/asset-extraction';
import { applyPack } from './apply-pack';
import { NO_IDS } from './language-pack.constants';
import type { LanguagePackParams, LanguagePackState, PackSwitchState } from './language-pack.type';
import { layeredNamesOf } from './layered-names-of';
import { useAppliedPacks } from './useAppliedPacks';
import { usePackChoices } from './usePackChoices';

const useLanguagePack = ({ set, names }: LanguagePackParams): LanguagePackState => {
  const setId = set?.id ?? null;
  const all = useProfilesStore((s) => s.profiles);
  const activeId = useProfilesStore((s) => s.active?.id ?? null);
  const [state, setState] = useState<PackSwitchState>('idle');

  const profiles = useMemo(
    () => all.filter((one) => (one.language ?? GAME_ROM_LANGUAGE) === setId),
    [all, setId],
  );
  const shown = profiles.find((one) => one.id === activeId) ?? profiles[0] ?? null;
  const saved = shown?.namePacks ?? NO_IDS;
  const packs = useAppliedPacks(saved);
  const ids = useMemo(() => packs?.map((pack) => pack.id) ?? saved, [packs, saved]);
  const choices = usePackChoices(set);
  const layered = useMemo(() => layeredNamesOf(set, names, packs ?? []), [set, names, packs]);

  const choose = useCallback(async (packId: string | null): Promise<void> => {
    setState('busy');
    try {
      setState(await applyPack(profiles, packId) ? 'idle' : 'failed');
    } catch {
      setState('failed');
    }
  }, [profiles]);

  return { profiles, ids, choices, state, choose, ...layered };
};

export { useLanguagePack };
