/* @layer renderer-components @kind types */
import type { FieldEditProps, StudioTabRef } from '../../behavior/studio-tab.type';

interface WorldFieldProps extends FieldEditProps {
  fieldId: string;
}

interface WorldCountProps extends WorldFieldProps {
  hint?: string;
}

/** The event that hands a follower over, and the byte of the ledger that records it. */
interface FollowerEvent {
  name: string;
  ledgerFieldId: string;
  mask: number;
}

interface FollowerNoticeProps {
  block: Uint8Array;
  onGoTo: (fieldId: string) => void;
  tabOf: (fieldId: string) => StudioTabRef | null;
}

export type { FollowerEvent, FollowerNoticeProps, WorldCountProps, WorldFieldProps };
