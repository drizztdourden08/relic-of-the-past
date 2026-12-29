/* @layer bridge-wasm @kind logic */
import { tellerWords } from '@rotp/randomizer';
import { entriesOf } from './entries-of';
import { entryAt } from './entry-at';
import { isLastPage } from './is-last-page';
import { menuLine } from './menu-line';
import { sellHelp } from './sell-help';
import { tellerOrder } from './teller-order';
import { REPORT, ROWS_PER_PAGE } from './tellers.constants';
import { tellersState } from './tellers-state';
import type { TellerRound, TellerVisit } from './tellers.type';
import { visitLine } from './visit-line';

const showMenu = (round: TellerRound, visit: TellerVisit): void => {
  visit.phase = 'menu';
  visitLine.say(menuLine(visit, round.voice));
};

const beginVisit = async (round: TellerRound, area: number): Promise<void> => {
  const teller = round.plan.tellers.find((one) => one.area === area);
  if (!teller) {
    tellerOrder.ends(false);
    return;
  }
  visitLine.forget();
  const visit: TellerVisit = { teller, entries: [], page: 0, phase: 'told', lines: [] };
  tellersState.visit = visit;
  visit.entries = await entriesOf(round, teller);
  if (tellersState.visit !== visit) return;
  if (visit.entries.length === 0) visitLine.say(tellerWords('nothing', round.voice.voice));
  else showMenu(round, visit);
};

const answerMenu = (round: TellerRound, visit: TellerVisit, row: number): void => {
  const entry = entryAt(visit, row);
  if (entry) sellHelp(round, visit, entry);
  else if (row === ROWS_PER_PAGE && !isLastPage(visit)) {
    visit.page += 1;
    showMenu(round, visit);
  } else tellerOrder.ends(false);
};

const onTellerReport = (what: number, value: number): void => {
  const { round, visit } = tellersState;
  if (!round) return;
  if (what === REPORT.asked) void beginVisit(round, value);
  else if (what === REPORT.ended) visitLine.forget();
  else if (visit?.phase === 'menu') answerMenu(round, visit, value);
  else if (visit?.phase === 'broke') showMenu(round, visit);
  else tellerOrder.ends(visit?.teller.heals === true && visit.entries.length > 0);
};

export { onTellerReport };
