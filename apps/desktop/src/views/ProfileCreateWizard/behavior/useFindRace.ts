/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { findRace } from '@app/game/race-lobby';
import { freshRaceDraft } from '@app/race-draft';
import type { RaceSearch } from '@app/race-online';
import type { PlayStepProps } from '../sub-components/PlayStep/PlayStep.type';
import { copiedRaceValues } from './copied-race-values';

const useFindRace = ({ values, update }: PlayStepProps) => {
  const { online, rom } = values;
  const { server, code, playerName, search } = online;
  const canFind = [server, code, playerName, rom].every((text) => text.trim() !== '') && search.kind !== 'looking';

  const find = useCallback(async () => {
    const show = (next: RaceSearch): void => update({ online: { ...online, search: next } });
    show({ kind: 'looking' });
    const found = await findRace({ server: server.trim(), code: code.trim(), romFile: rom, displayName: playerName.trim() });
    if (!found.ok) {
      show({ kind: 'refused', text: found.text });
      return;
    }
    const { race } = found;
    update({ ...copiedRaceValues(race), race: freshRaceDraft(race), online: { ...online, search: { kind: 'found', race } } });
  }, [code, online, playerName, rom, server, update]);

  return { find: () => { void find(); }, canFind };
};

export { useFindRace };
