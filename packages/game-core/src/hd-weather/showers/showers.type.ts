/* @layer bridge-wasm @kind types */
type ShowerChance = 'off' | 'rare' | 'normal' | 'often';
type ShowerPlace = 'open' | 'nearDoor' | 'map' | 'elsewhere';

interface Shower {
  number: number;
  start: number;
  end: number;
  level: number;
  dryMs: number;
  poolMs: number;
  boltShare: number;
}

interface Sky {
  gloom: number;
  rain: number;
  wet: number;
  pools: number;
}

interface Bolt {
  round: number;
  since: number;
}

interface ShowerState extends Sky {
  bolt: Bolt | null;
  isKnown: boolean;
}

interface ShowerScene {
  area: number;
  stage: number;
  isCovered: boolean;
}

interface ShowerStep {
  now: number;
  passed: number;
  chance: ShowerChance;
}

export type { Bolt, Shower, ShowerChance, ShowerPlace, ShowerScene, ShowerState, ShowerStep, Sky };
