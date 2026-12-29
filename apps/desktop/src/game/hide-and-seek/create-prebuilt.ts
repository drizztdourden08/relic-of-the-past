/* @layer bridge-wasm @kind logic */
import type { HideRules } from '@rotp/play-modes';
import { buildRound, isRoundRunning } from '@app/game/prepared-round';
import type { BuiltRound, PreparedRound } from '@app/game/prepared-round';
import { START_PLACE } from './hide-and-seek.constants';

const createPrebuilt = (playerName: string) => {
  let building: Promise<BuiltRound> | undefined;
  const roundOf = (rules: HideRules): PreparedRound => ({ playerName, place: START_PLACE, rules });

  return {
    roundOf,
    prepare: (rules: HideRules): void => {
      building = isRoundRunning() ? undefined : buildRound(roundOf(rules));
    },
    take: (): Promise<BuiltRound> | undefined => {
      const taken = building;
      building = undefined;
      return taken;
    },
  };
};

export { createPrebuilt };
