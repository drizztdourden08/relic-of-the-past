/* @layer renderer-components @kind types */
import type { SpecOf } from '../element-spec.type';

type RepeatSource = Omit<SpecOf<'repeat'>, 'type' | 'child'>;

export type { RepeatSource };
