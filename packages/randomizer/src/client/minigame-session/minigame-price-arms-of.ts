/* @layer bridge-wasm @kind logic */
import type { MinigamePricesArm } from '@rotp/game-core';
import { MINIGAME_IDS } from '../../world/minigames/minigame-games.constants';
import type { MinigameTables } from '../../world/minigames/tables';
import { nativeDemandOf } from '../pond-demand-native';
import type { MinigamePriceMessagesOf } from './minigame-session.type';

interface MinigamePriceContext {
  priceMessagesOf: MinigamePriceMessagesOf;
  receiveIdOf: (item: string) => number | undefined;
}

const minigamePriceArmsOf = ({ prices }: MinigameTables, { priceMessagesOf, receiveIdOf }: MinigamePriceContext): MinigamePricesArm[] =>
  prices.map(({ game, list }) => {
    const number = MINIGAME_IDS.indexOf(game);
    return {
      game: number,
      tail: list.tail,
      prices: list.prices.map((price, round) => {
        const demand = nativeDemandOf(price, receiveIdOf);
        if (typeof demand === 'string') throw new Error(`minigame price: ${demand}`);
        return { ...demand, ...priceMessagesOf(number, round) };
      }),
    };
  });

export { minigamePriceArmsOf };
export type { MinigamePriceContext };
