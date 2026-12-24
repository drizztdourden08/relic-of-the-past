/* @layer shared-hud @kind logic */
import { validateAnimations, validateTransition } from '../validate-motion';
import { validateStyle } from '../validate-style';
import type { HudFlexContainer } from '../../types/hud-node';
import type { Issues } from '../validate-box';
import type { ValueContext } from '../validate-value.type';

const motionParts = (
  value: Record<string, unknown>, path: string, issues: Issues, context: ValueContext,
): Pick<HudFlexContainer, 'style' | 'animation' | 'transition'> => {
  const style = validateStyle(value.style, `${path}.style`, issues, context);
  const animation = validateAnimations(value.animation, `${path}.animation`, issues, context);
  const transition = validateTransition(value.transition, `${path}.transition`, issues, context);
  return {
    ...(style ? { style } : {}),
    ...(animation ? { animation } : {}),
    ...(transition ? { transition } : {}),
  };
};

export { motionParts };
