/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { RaceRefusal } from '@rotp/race-lobby';

const refusalText = (refusal: RaceRefusal): Message => {
  switch (refusal.reason) {
    case 'app': return msg('race-lobby:refusal.app', { theirs: refusal.theirs, ours: refusal.ours });
    case 'packs': return msg('race-lobby:refusal.packs', { packs: refusal.packs.map(({ id }) => id).join(', ') });
    case 'other-game': return msg('race-lobby:refusal.other-game');
    case 'unreadable': return msg('race-lobby:refusal.unreadable');
    case 'rules': return msg('race-lobby:refusal.rules');
    case 'rom': return msg('race-lobby:refusal.rom');
    case 'palace': return msg('race-lobby:refusal.palace');
    case 'seed': return msg('race-lobby:refusal.seed');
  }
};

export { refusalText };
