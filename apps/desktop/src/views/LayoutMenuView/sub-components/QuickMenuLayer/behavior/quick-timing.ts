/* @layer renderer-hud @kind logic */
import { resolveValue } from '@rotp/hud';
import type { HudQuickMenu } from '@rotp/hud';
import { REPEAT_DELAY_MS, REPEAT_EVERY_MS } from '../../../LayoutMenuView.constants';

const quickTiming = ({ repeatDelay, repeatEvery }: HudQuickMenu): { delay: number; every: number } => ({
  delay: resolveValue(repeatDelay ?? REPEAT_DELAY_MS, {}),
  every: resolveValue(repeatEvery ?? REPEAT_EVERY_MS, {}),
});

export { quickTiming };
