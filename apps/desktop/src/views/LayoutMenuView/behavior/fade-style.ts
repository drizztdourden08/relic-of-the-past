/* @layer renderer-hud @kind logic */
import type { CSSProperties } from 'react';
import { resolveValue } from '@rotp/hud';
import type { HudEnterExitTransition } from '@rotp/hud';
import { HIDDEN_SCALE } from '../LayoutMenuView.constants';

const fadeStyle = (spec: HudEnterExitTransition | undefined, shown: boolean, duration: number): CSSProperties => {
  if (!spec) return {};
  const moves = [
    ...(spec.properties.includes('position') ? ['translateY(-100%)'] : []),
    ...(spec.properties.includes('scale') ? [`scale(${resolveValue(spec.scaleFrom ?? HIDDEN_SCALE, {})})`] : []),
  ];
  const timing = `${duration}ms ${spec.easing ?? 'ease-out'}`;
  return {
    opacity: !shown && spec.properties.includes('opacity') ? 0 : 1,
    transform: shown || moves.length === 0 ? 'none' : moves.join(' '),
    transition: `opacity ${timing}, transform ${timing}`,
  };
};

export { fadeStyle };
