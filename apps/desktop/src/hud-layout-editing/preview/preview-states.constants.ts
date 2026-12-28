/* @layer renderer-components @kind constants */
import { ALL_BOTTLES, ALL_ITEMS, NO_ITEMS, SAMPLE_BOTTLES, SAMPLE_HUD, SAMPLE_ITEMS, SAMPLE_SWORD_TIER } from '../sample-state';
import type { PreviewSample, PreviewState } from './preview.type';

const BASE: PreviewSample = {
  counters: { ...SAMPLE_HUD, healthCurrent: 80, healthCapacity: 80, magicPower: 128 },
  items: SAMPLE_ITEMS,
  bottles: SAMPLE_BOTTLES,
  swordTier: SAMPLE_SWORD_TIER,
  isEmptyHanded: false,
  isMenuOpen: false,
};

const PREVIEW_STATES: readonly PreviewState[] = [
  { id: 'full', label: 'hud-editor:preview.state.full', sample: BASE },
  {
    id: 'low',
    label: 'hud-editor:preview.state.low',
    sample: { ...BASE, counters: { ...SAMPLE_HUD, healthCurrent: 8, healthCapacity: 80, magicPower: 16 } },
  },
  {
    id: 'no-magic',
    label: 'hud-editor:preview.state.no-magic',
    sample: { ...BASE, counters: { ...BASE.counters, magicPower: 0 } },
  },
  {
    id: 'twenty',
    label: 'hud-editor:preview.state.twenty',
    sample: { ...BASE, counters: { ...BASE.counters, healthCurrent: 160, healthCapacity: 160 } },
  },
  {
    id: 'all-items',
    label: 'hud-editor:preview.state.all-items',
    sample: {
      ...BASE,
      counters: {
        ...BASE.counters, bombs: 50, maxBombs: 50, arrows: 70, maxArrows: 70, rupees: 9999, maxRupees: 9999,
        walletUpgrades: true,
      },
      items: ALL_ITEMS,
      bottles: ALL_BOTTLES,
      swordTier: 4,
    },
  },
  {
    id: 'no-items',
    label: 'hud-editor:preview.state.no-items',
    sample: {
      ...BASE,
      counters: { ...BASE.counters, healthCurrent: 24, healthCapacity: 24, bombs: 0, arrows: 0, keys: 0, rupees: 0 },
      items: NO_ITEMS,
      bottles: [],
      swordTier: 0,
      isEmptyHanded: true,
    },
  },
  { id: 'menu', label: 'hud-editor:preview.state.menu', sample: { ...BASE, isMenuOpen: true } },
];

export { PREVIEW_STATES };
