/* @layer bridge-wasm @kind logic */
import { logSeedSecret } from '@app/game/race/log-seed-secret';
import { getModule } from '@rotp/game-core';
import type { GroveGames } from '@rotp/randomizer';
import { GROVE_LIST, GROVE_OPENS, GROVE_TRICK } from './grove-games.constants';

const setGroveRules = (games: GroveGames | undefined): void => {
  const mod = getModule();
  if (!mod) return;
  const call = (name: string, ...args: readonly number[]): void => {
    mod.ccall(name, null, args.map(() => 'number' as const), [...args]);
  };
  if (games === undefined) {
    call('WasmClearGroveRules');
    return;
  }
  const { stream, ball, pots } = games;
  call('WasmStartGroveRules', stream);
  if (ball) {
    call('WasmSetGroveBallRules', GROVE_OPENS[ball.opens], ball.balls, ball.speed, ball.speedUp, ball.choice ? 1 : 0);
    ball.prices.forEach((rupees) => call('WasmAddGrovePrice', GROVE_LIST.ball, rupees));
  }
  if (pots) {
    const tricks = pots.tricks.reduce((bits, trick) => bits + GROVE_TRICK[trick], 0);
    call('WasmSetGrovePotRules', GROVE_OPENS[pots.opens], ...pots.pots, ...pots.moves, tricks, pots.pays, pots.prices.length === 0 ? 1 : 0);
    pots.prices.forEach((rupees) => call('WasmAddGrovePrice', GROVE_LIST.pots, rupees));
  }
  logSeedSecret(`[Randomizer] Games in the grove: ${JSON.stringify({ ball, pots })}`);
};

export { setGroveRules };
