/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import { ONE_HIT_PLACES } from '@rotp/randomizer';
import type { OneHit } from '@rotp/randomizer';
import { log } from '../../log-bus';
import { setSeedTableActive } from '../item-power';
import { NOWHERE, ONE_HIT_RULE, SECONDS_PER_MINUTE } from './arm-one-hit.constants';

const tell = (where: number, seconds: number, rules: number): void => {
  getModule()?.ccall('WasmSetOneHit', null, ['number', 'number', 'number'], [where, seconds, rules]);
};

const armOneHit = (oneHit?: OneHit): void => {
  setSeedTableActive('one-hit', oneHit !== undefined);
  if (oneHit === undefined) {
    tell(NOWHERE, 0, 0);
    return;
  }
  const { where, minutes, fairySaves, fallCounts } = oneHit;
  const rules = (fairySaves ? ONE_HIT_RULE.fairySaves : 0) | (fallCounts ? ONE_HIT_RULE.fallCounts : 0);
  tell(ONE_HIT_PLACES.indexOf(where) + 1, minutes * SECONDS_PER_MINUTE, rules);
  log.randomizer(`[Randomizer] One hit ends it: ${where}, after ${minutes} minutes`);
};

export { armOneHit };
