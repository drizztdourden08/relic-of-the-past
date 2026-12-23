/* @layer shared-types @kind types */
import type { HudPackProblem } from '@rotp/packs';

interface FailedDocument {
  container: 'rhud';
  file: string;
  problem: HudPackProblem | 'unknown';
  detail: string;
}

interface DocumentsInvokeContract {
  'documents:takeFailed': () => Promise<FailedDocument[]>;
}

export type { DocumentsInvokeContract, FailedDocument };
