/* @layer bridge-wasm @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import type { ReceiptLanguage, RecordNameOf } from '@rotp/randomizer';
import { loadActiveNames } from '@app/game/record-text/load-active-names';
import { recordKey } from '@app/game/record-text/record-key';
import { PACK_NAME_KINDS } from './receipt-voice.constants';

const packNamesInUse = async (language: ReceiptLanguage): Promise<RecordNameOf> => {
  const profile = useProfilesStore.getState().active;
  const names = await loadActiveNames({
    locale: language, language: profile?.language, namePacks: profile?.namePacks ?? [],
  });
  return (id) => PACK_NAME_KINDS.map((kind) => names.get(recordKey(kind, id))).find((name) => name !== undefined);
};

export { packNamesInUse };
