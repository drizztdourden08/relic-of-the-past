/* @layer shared-types @kind types */
import type { Container, PackFileProblem } from '@rotp/hub-contracts';
import type { HudPackProblem } from '@rotp/packs';

interface FailedHudPack {
  container: 'rhud';
  file: string;
  problem: HudPackProblem | 'unknown';
  detail: string;
}

interface FailedPackFile {
  container: Exclude<Container, 'rhud'>;
  file: string;
  problem: PackFileProblem;
}

type FailedDocument = FailedHudPack | FailedPackFile;

interface DocumentsInvokeContract {
  'documents:takeFailed': () => Promise<FailedDocument[]>;
}

export type { DocumentsInvokeContract, FailedDocument };
