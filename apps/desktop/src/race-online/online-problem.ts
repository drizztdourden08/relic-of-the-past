/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { slotNameError } from '@drizztdourden08/brock-randomizer/archipelago';
import { namesOf } from './names-of';
import type { RaceOnlineDraft } from './race-online-draft.type';

const roomHostProblem = ({ form, players, playerName }: RaceOnlineDraft): Text | null => {
  if (playerName.trim() === '') return msg('race-lobby:problem.no-player');
  const names = [playerName.trim(), ...(form === 'shared' ? namesOf(players) : [])];
  if (form === 'shared' && names.length < 2) return msg('race-lobby:problem.no-others');
  return names.map(slotNameError).find((problem) => problem !== null) ?? null;
};

const onlineProblem = (draft: RaceOnlineDraft): Text | null => {
  const { company, role, via, server, playerName, search } = draft;
  if (company === 'alone') return null;
  if (role === 'host' && via === 'archipelago') return roomHostProblem(draft);
  if (server.trim() === '') return msg('race-lobby:problem.no-server');
  if (playerName.trim() === '') return msg('race-lobby:problem.no-player');
  if (role === 'guest' && search.kind === 'refused') return search.text;
  return role === 'guest' && search.kind !== 'found' ? msg('race-lobby:problem.no-race') : null;
};

export { onlineProblem };
