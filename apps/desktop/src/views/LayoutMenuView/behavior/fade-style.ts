/* @layer renderer-hud @kind logic */
import type { CSSProperties } from 'react';
import { resolveValue } from '@rotp/hud';
import type { HudEnterExitTransition } from '@rotp/hud';
import { HIDDEN_SCALE, SLIDE_OUT } from '../LayoutMenuView.constants';

const hiddenShape = ({ properties, from = 'top', scaleFrom = HIDDEN_SCALE }: HudEnterExitTransition): string => [
  ...(properties.includes('position') ? [SLIDE_OUT[from]] : []),
  ...(properties.includes('scale') ? [`scale(${resolveValue(scaleFrom, {})})`] : []),
].join(' ');

const fadeStyle = (spec: HudEnterExitTransition | undefined, shown: boolean, duration: number): CSSProperties => {
  if (!spec) return {};
  const timing = `${duration}ms ${spec.easing ?? 'ease-out'}`;
  return {
    opacity: !shown && spec.properties.includes('opacity') ? 0 : 1,
    transform: (!shown && hiddenShape(spec)) || 'none',
    transition: `opacity ${timing}, transform ${timing}`,
  };
};

export { fadeStyle };
