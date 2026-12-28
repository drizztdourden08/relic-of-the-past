/* @layer bridge-wasm @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { liveSettingsNow } from '@rotp/game-core';
import { loadActiveNames } from '@app/game/record-text/load-active-names';
import type { ReceiptLanguage, RecordNameOf } from '@rotp/randomizer';

const renamedRecords = async (locale: ReceiptLanguage, nameOf: RecordNameOf): Promise<RecordNameOf | undefined> => {
  const { active } = useProfilesStore.getState();
  if (!active?.namePacks?.length || liveSettingsNow()?.vanillaSafe === true) return undefined;
  const { language, namePacks } = active;
  const names = await loadActiveNames({ locale, language, namePacks, originalOf: (_kind, id) => nameOf(id) });
  if (names.size === 0) return undefined;
  return (id) => names.get(`item:${id}`) ?? names.get(`place:${id}`) ?? names.get(`check:${id}`);
};

export { renamedRecords };
