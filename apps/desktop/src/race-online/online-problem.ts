/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { RaceOnlineDraft } from './race-online-draft.type';

const onlineProblem = ({ company, role, server, playerName, search }: RaceOnlineDraft): Text | null => {
  if (company === 'alone') return null;
  if (server.trim() === '') return msg('race-lobby:problem.no-server');
  if (playerName.trim() === '') return msg('race-lobby:problem.no-player');
  if (role === 'guest' && search.kind === 'refused') return search.text;
  return role === 'guest' && search.kind !== 'found' ? msg('race-lobby:problem.no-race') : null;
};

export { onlineProblem };
