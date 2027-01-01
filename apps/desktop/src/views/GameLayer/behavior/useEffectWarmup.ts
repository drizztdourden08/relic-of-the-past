/* @layer renderer-components @kind hook */
import { useEffect } from 'react';
import type { WantedEffects } from './effects-wanted.type';
import { warmEffects } from './warm-effects';
import type { EffectName } from './useCanvasOverlayLoop.type';

const namesOf = ({ hasGround, hasHoles, hasCover, hasSeasons, hasWater, hasLight, hasWeather }: WantedEffects): EffectName[] => [
  ...(hasGround ? ['ground'] as const : []), ...(hasSeasons ? ['seasons', 'snow'] as const : []), ...(hasLight ? ['light'] as const : []),
  ...(hasHoles ? ['holes'] as const : []), ...(hasCover ? ['cover'] as const : []),
  ...(hasWater ? ['water'] as const : []), ...(hasWeather ? ['weather'] as const : []),
];

const useEffectWarmup = (effects: WantedEffects, status: string): void => {
  const names = namesOf(effects).join();
  useEffect(() => (status === 'idle' && names !== '' ? warmEffects(namesOf(effects)) : undefined), [names, status]);
};

export { useEffectWarmup };
