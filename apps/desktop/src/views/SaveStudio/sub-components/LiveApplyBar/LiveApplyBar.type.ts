/* @layer renderer-components @kind types */
import type { LiveApply, LiveOffer, LiveOutcome } from '../../behavior/live-apply.type';

interface LiveApplyBarProps {
  locked: boolean;
  live: LiveApply;
}

interface LockCalloutProps {
  offer: LiveOffer;
}

interface OutcomeLineProps {
  bytes: number;
  outcome: LiveOutcome | null;
}

interface RefusedLineProps {
  reason: string;
}

export type { LiveApplyBarProps, LockCalloutProps, OutcomeLineProps, RefusedLineProps };
