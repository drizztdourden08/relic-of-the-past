/* @layer shared-hud @kind logic */
import { FULL_PAD, NO_CONTROLS, SMALL_PAD } from './controllers.constants';
import type { HudControls } from '../../types/hud-controls';

const sampleControls = (slotCount: number): HudControls => {
  if (slotCount <= 0) return NO_CONTROLS;
  const isSmall = slotCount <= SMALL_PAD.length;
  const positions = isSmall ? SMALL_PAD : FULL_PAD;
  return {
    kind: isSmall ? 'snes' : 'generic',
    slots: Array.from({ length: slotCount }, (_, at) => ({ slot: at + 1, at: positions[at] ?? null })),
  };
};

export { sampleControls };
