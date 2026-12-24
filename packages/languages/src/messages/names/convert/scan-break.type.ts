/* @layer shared-game @kind types */
import type { BreakId } from '../resolve/text-spelling';

type PhraseSplit = { head: string; tail: string };

type BreakSite = {
  entryId: number;
  tokenIndex: number;
  before: string;
  breakId: BreakId;
  after: string;
  afterIndex: number;
};

type BreakAt = { breakId: BreakId; length: number };

export type { BreakAt, BreakSite, PhraseSplit };
