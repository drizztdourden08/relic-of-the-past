/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { findRace } from '@app/game/race-lobby';
import { readRoomRace } from '@app/game/race-room';
import { freshRaceDraft } from '@app/race-draft';
import type { RaceSearch } from '@app/race-online';
import type { PlayStepProps } from '../sub-components/PlayStep/PlayStep.type';
import { copiedRaceValues } from './copied-race-values';

const useFindRace = ({ values, update }: PlayStepProps) => {
  const { online, rom } = values;
  const { server, code, playerName, password, search, via } = online;
  const canFind = [server, ...(via === 'archipelia' ? [code] : []), playerName, rom].every((text) => text.trim() !== '') && search.kind !== 'looking';

  const find = useCallback(async () => {
    const show = (next: RaceSearch): void => update({ online: { ...online, search: next } });
    show({ kind: 'looking' });
    const found = via === 'archipelago'
      ? await readRoomRace({ url: server.trim(), slot: playerName.trim(), password: password === '' ? null : password, romFile: rom })
      : await findRace({ server: server.trim(), code: code.trim(), romFile: rom, displayName: playerName.trim() });
    if (!found.ok) {
      show({ kind: 'refused', text: found.text });
      return;
    }
    const { race } = found;
    update({ ...copiedRaceValues(race), race: freshRaceDraft(race), online: { ...online, search: { kind: 'found', race, ...(found.seed === undefined ? {} : { seed: found.seed }) } } });
  }, [code, online, password, playerName, rom, server, update, via]);

  return { find: () => { void find(); }, canFind };
};

export { useFindRace };
