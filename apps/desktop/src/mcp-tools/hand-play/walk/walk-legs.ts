/* @layer renderer-app @kind logic */
import type { WalkStep } from '@rotp/navigation';
import type { WalkLeg } from './walk.type';

const isTurn = (step: WalkStep, next: WalkStep | undefined): boolean =>
  next === undefined || next.kind !== 'step' || next.walk !== step.walk
  || (step.walk === 'up' || step.walk === 'down' ? next.to.at.x !== step.to.at.x : next.to.at.y !== step.to.at.y);

const walkLegs = (path: readonly WalkStep[]): WalkLeg[] => path.flatMap((step, index): WalkLeg[] => {
  if (step.kind !== 'step') return [{ kind: 'cross', walk: step.walk, from: step.from.at, to: step.to.at }];
  return isTurn(step, path[index + 1]) || index === 0 ? [{ kind: 'walk', to: step.to.at }] : [];
});

export { walkLegs };
