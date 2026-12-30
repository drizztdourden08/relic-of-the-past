/* @layer shared-game @kind logic */
import type { LocationKey } from '../../location-key.type';

const seedKey = {
  goalWins: (subset: readonly string[]): string => `goalWins:${subset.join('+')}`,
  goalNumber: (condition: string): string => `goalNumber:${condition}`,
  goalBossWorld: 'goalBossWorld',
  goalAtSage: 'goalAtSage',
  shopPrice: (slot: LocationKey): string => `shopPrice:${slot}`,
  minigamePrice: (game: string, slot: string): string => `minigamePrice:${game}:${slot}`,
  minigameOpens: (game: string): string => `minigameOpens:${game}`,
  keysNeeded: (key: string, asked: number): string => `keysNeeded:${key}:${asked}`,
  sellsKeys: (shop: string): string => `sellsKeys:${shop}`,
  keyPrice: (shop: string): string => `keyPrice:${shop}`,
  sellerPrice: (seller: LocationKey): string => `sellerPrice:${seller}`,
  bunny: (what: string): string => `bunny:${what}`,
  arenaBoss: (arena: string): string => `arenaBoss:${arena}`,
  flying: (what: string): string => `flying:${what}`,
  keyOrder: (what: string): string => `keyOrder:${what}`,
  pondPrice: (slot: LocationKey): string => `pondPrice:${slot}`,
  pondDemand: (rung: LocationKey): string => `pondDemand:${rung}`,
  pondGated: (rung: LocationKey): string => `pondGated:${rung}`,
} as const;

export { seedKey };
