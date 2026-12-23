/* @layer renderer-hud @kind logic */
import type { CSSProperties } from 'react';
import type { HudNoticeTiming } from '@rotp/hud';

const timingCss = ({ stay, enter = 0, exit = 0, slide = 0 }: HudNoticeTiming, scale: number): CSSProperties => ({
  '--notice-enter': `${enter}ms`,
  '--notice-exit': `${exit}ms`,
  '--notice-leave': `${Math.max(0, stay - exit)}ms`,
  '--notice-slide': `${slide * scale}px`,
} as CSSProperties);

export { timingCss };
