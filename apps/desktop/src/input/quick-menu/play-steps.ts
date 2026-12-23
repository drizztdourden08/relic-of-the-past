/* @layer renderer-lib @kind logic */
import { quickMenuState } from './quick-menu-state';
import type { QuickMenuListener, QuickStep } from './quick-menu.type';

const playSteps = (steps: readonly QuickStep[], { repeat, onStep }: QuickMenuListener): void => {
  const now = performance.now();
  const fresh = steps.filter(step => !quickMenuState.steps.includes(step));
  const { repeating } = quickMenuState;
  quickMenuState.steps = steps;

  const newest = fresh.at(-1);
  if (newest) {
    quickMenuState.repeating = repeat.every > 0 ? { step: newest, due: now + repeat.delay } : null;
    fresh.forEach(onStep);
  } else if (repeating && !steps.includes(repeating.step)) {
    quickMenuState.repeating = null;
  } else if (repeating && now >= repeating.due) {
    quickMenuState.repeating = { step: repeating.step, due: now + repeat.every };
    onStep(repeating.step);
  }
};

export { playSteps };
