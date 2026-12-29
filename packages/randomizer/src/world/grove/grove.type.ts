/* @layer shared-game @kind types */
type GroveOpens = 'start' | 'flute' | 'bird';

type GroveTrick = 'pretend' | 'two';

interface GroveBallRules {
  opens: GroveOpens;
  balls: number;
  speed: number;
  speedUp: number;
  choice: boolean;
  prizeEvery: number;
}

interface GrovePotRules {
  opens: GroveOpens;
  pots: readonly [fewest: number, most: number];
  moves: readonly [first: number, most: number];
  tricks: readonly GroveTrick[];
  pays: number;
  prizeEvery: number;
}

interface GroveGames {
  stream: number;
  ball?: GroveBallRules;
  pots?: GrovePotRules;
}

export type { GroveBallRules, GroveGames, GroveOpens, GrovePotRules, GroveTrick };
