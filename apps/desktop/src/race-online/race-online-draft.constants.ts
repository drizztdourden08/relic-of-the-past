/* @layer renderer-lib @kind constants */
import { CLASSIC_LOBBY } from '@rotp/race-lobby';
import type { RaceOnlineDraft } from './race-online-draft.type';

const FRESH_ONLINE_DRAFT: RaceOnlineDraft = {
  company: 'alone', role: 'host', via: 'archipelia', hosted: false, form: 'shared', players: '', server: '', password: '', playerName: '', code: '', search: { kind: 'none' }, choices: CLASSIC_LOBBY,
};

export { FRESH_ONLINE_DRAFT };
