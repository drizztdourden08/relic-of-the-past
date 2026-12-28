/* @layer renderer-components @kind types */
import type { StepBodyProps } from './StepBody.type';

type ReviewStepProps = Pick<StepBodyProps, 'wizard' | 'sets' | 'progress'>;

export type { ReviewStepProps };
