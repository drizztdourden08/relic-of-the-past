/* @layer renderer-components @kind logic */
import { SAMPLE_BOTTLES, SAMPLE_ITEMS, SAMPLE_SWORD_TIER } from '../sample-state';
import { PREVIEW_STATES } from './preview-states.constants';
import type { PreviewSample, PreviewState, PreviewStateId, PreviewStates } from './preview.type';

const gameState = (counters: PreviewSample['counters'], items: readonly number[]): PreviewState => ({
  id: 'game',
  label: 'hud-editor:preview.state.game',
  sample: {
    counters,
    items: [items[0] ?? 0, ...SAMPLE_ITEMS.slice(1)],
    bottles: SAMPLE_BOTTLES,
    swordTier: SAMPLE_SWORD_TIER,
    isEmptyHanded: false,
    isMenuOpen: false,
  },
});

const previewStatesOf = (
  hud: PreviewSample['counters'], items: readonly number[], picked: PreviewStateId | null,
): PreviewStates => {
  const states = hud.healthCapacity > 0 ? [gameState(hud, items), ...PREVIEW_STATES] : PREVIEW_STATES;
  const current = states.find((state) => state.id === picked) ?? states[0] ?? gameState(hud, items);
  return { states, current };
};

export { previewStatesOf };
