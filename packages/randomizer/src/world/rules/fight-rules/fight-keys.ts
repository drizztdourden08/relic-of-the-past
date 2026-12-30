/* @layer shared-game @kind logic */
import type { FightSide, HeartPlace, LimitedKind } from './fight-rules.type';

const fightKey = {
  isTough: (side: FightSide): string => `fight:${side}:tough`,
  needed: (side: FightSide, kind: LimitedKind, usual: number): string => `fight:${side}:${kind}:${usual}`,
  hearts: (place: HeartPlace): string => `fight:hearts:${place}`,
} as const;

export { fightKey };
