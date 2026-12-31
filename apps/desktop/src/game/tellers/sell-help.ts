/* @layer bridge-wasm @kind logic */
import { tellerWords } from '@rotp/randomizer';
import { showWay } from './show-way';
import { taleLine } from './tale-line';
import { tellHelp } from './tell-help';
import { tellerMemory } from './teller-memory';
import { tellerOrder } from './teller-order';
import type { TellerEntry, TellerRound, TellerVisit } from './tellers.type';
import { visitLine } from './visit-line';

const sellHelp = (round: TellerRound, visit: TellerVisit, { help, price, amount, spot }: TellerEntry): void => {
  if (!tellerOrder.takes(price, amount)) {
    visit.phase = 'broke';
    visitLine.say(tellerWords('broke', round.voice.voice));
    return;
  }
  visit.phase = 'told';
  tellerMemory.addSold(help);
  if (spot === null) {
    tellerOrder.reads();
    return;
  }
  if (help === 'way') showWay(spot.check, round.plan.stays);
  else tellerMemory.addTold(spot.check);
  tellHelp(help, spot);
  visitLine.say(taleLine(round, help, spot), true);
};

export { sellHelp };
