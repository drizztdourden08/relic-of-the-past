/* @layer renderer-components @kind types */
import type { NewChange, SaveWarning } from '@rotp/game-core';
import type { StudioTabRef } from '../../behavior/studio-tab.type';

interface WorldEditProps {
  block: Uint8Array;
  readOnly: boolean;
  change: (change: NewChange) => void;
}

interface WorldFieldProps extends WorldEditProps {
  fieldId: string;
}

interface WorldCountProps extends WorldFieldProps {
  hint?: string;
}

interface WorldCalloutsProps {
  warnings: readonly SaveWarning[];
  readOnly: boolean;
  change: (change: NewChange) => void;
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

export type { FollowerEvent, FollowerNoticeProps, WorldCalloutsProps, WorldCountProps, WorldEditProps, WorldFieldProps };
