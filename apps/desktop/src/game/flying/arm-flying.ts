/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import type { Flying } from '@rotp/randomizer';
import { setSeedTableActive } from '../item-power';
import { DARK_SHIFT, FLIGHT_LEVEL, FLIGHT_RULE } from './flying.constants';

const bitsOf = (landings: readonly number[]): number => landings.reduce((bits, landing) => bits | (1 << (landing - 1)), 0);

const rulesOf = ({ light, dark, crossesOnceBeen, needsPearl, rabbitCalls }: Flying): number =>
  (light.onlyBeen ? FLIGHT_RULE.lightBeen : 0) | (dark.onlyBeen ? FLIGHT_RULE.darkBeen : 0)
  | (crossesOnceBeen ? FLIGHT_RULE.crossOnceBeen : 0) | (needsPearl ? FLIGHT_RULE.needsPearl : 0)
  | (rabbitCalls ? FLIGHT_RULE.rabbitCalls : 0);

const armFlying = (flying?: Flying): void => {
  const mod = getModule();
  if (!mod) return;
  const args = flying === undefined ? [FLIGHT_LEVEL.original, 0, 0] : [
    flying.bothWorlds ? FLIGHT_LEVEL.bothWorlds : FLIGHT_LEVEL.darkToo,
    bitsOf(flying.light.landings) | (bitsOf(flying.dark.landings) << DARK_SHIFT),
    rulesOf(flying),
  ];
  mod.ccall('WasmSetFlight', null, ['number', 'number', 'number'], args);
  setSeedTableActive('flying', flying !== undefined);
};

export { armFlying };
