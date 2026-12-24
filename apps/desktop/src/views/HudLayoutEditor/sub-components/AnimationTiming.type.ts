/* @layer renderer-components @kind types */
import type { AnimationGroupProps } from './AnimationGroup.type';

type AnimationTimingProps = Pick<AnimationGroupProps, 'animation' | 'onChange' | 'scope' | 'insideRepeat'>;

export type { AnimationTimingProps };
