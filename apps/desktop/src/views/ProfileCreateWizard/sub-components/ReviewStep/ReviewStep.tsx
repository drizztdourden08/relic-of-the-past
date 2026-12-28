/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { WizardReview } from '@drizztdourden08/tessera/composites';
import { reviewSections } from '../../behavior/review-sections';
import type { ReviewStepProps } from './ReviewStep.type';

const ReviewStep = ({ wizard, languages }: ReviewStepProps) => {
  const t = useT();
  const text = useText();
  return (
    <WizardReview
      sections={reviewSections(wizard.values, languages, t, text)}
      disabled={wizard.busy}
      onEdit={(stepId) => wizard.goTo(stepId)}
    />
  );
};

export { ReviewStep };
