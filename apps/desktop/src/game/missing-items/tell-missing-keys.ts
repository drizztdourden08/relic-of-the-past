/* @layer bridge-wasm @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { toast } from '@drizztdourden08/tessera/composites';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import type { DungeonRecord } from '@rotp/game-data';
import { textOf } from '@app/shell/text-bridge';
import { placeName } from '../record-text/place-name';
import { getSessionState } from '../randomizer-client/session-store/get-session-state';
import { keysToldMemory } from './keys-told-memory';
import { MISSING_KEYS_TOAST_ID } from './missing-items.constants';

const tellMissingKeys = (dungeons: readonly DungeonRecord[]): void => {
  const profileId = useProfilesStore.getState().active?.id;
  if (dungeons.length === 0 || profileId === undefined) return;
  const told = [getSessionState().placement?.seed, ...dungeons.map(({ id }) => id)].join(' ');
  if (keysToldMemory.read(profileId) === told) return;
  keysToldMemory.keep(profileId, told);
  const places = dungeons.map(placeName).join(', ');
  toast({ id: MISSING_KEYS_TOAST_ID, message: textOf(msg('views-game-session:missingItems.smallKeys', { places })), variant: 'warning', duration: 0 });
};

export { tellMissingKeys };
