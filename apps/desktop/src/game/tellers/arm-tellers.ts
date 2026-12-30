/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import { tellerWords } from '@rotp/randomizer';
import type { Placement } from '@rotp/randomizer';
import { logSeedSecret } from '@app/game/race/log-seed-secret';
import { createPathFinder } from '@app/path-guide';
import { setSeedTableActive } from '../item-power';
import { appendSessionReceiptMessage } from '../session-dialogue';
import { clearTellers } from './clear-tellers';
import { keepSoldWay } from './keep-sold-way';
import { onTellerReport } from './on-teller-report';
import { MOST_TELLERS, NO_AREA } from './tellers.constants';
import { tellersState } from './tellers-state';
import type { TellerVoice } from './tellers.type';

const deferOutOfWasmFrame = (what: number, value: number): void => queueMicrotask(() => onTellerReport(what, value));

const armTellers = (placement: Placement, voice: TellerVoice): void => {
  clearTellers();
  const { tellers: plan } = placement;
  const mod = getModule();
  if (!mod || plan === undefined) return;
  const greeting = appendSessionReceiptMessage(tellerWords('greeting', voice.voice));
  if (greeting === null) return;
  const areas = Array.from({ length: MOST_TELLERS }, (_, at) => plan.tellers[at]?.area ?? NO_AREA);
  mod.ccall('WasmSetTellers', null, ['number', 'number', 'number', 'number', 'number'], [...areas, greeting]);
  tellersState.round = { placement, plan, voice, finder: createPathFinder(), stop: keepSoldWay() };
  Object.assign(window, { __onTellerVisit: deferOutOfWasmFrame });
  setSeedTableActive('tellers', true);
  logSeedSecret(`[Randomizer] Fortune tellers armed: ${JSON.stringify(plan)}`);
};

export { armTellers };
