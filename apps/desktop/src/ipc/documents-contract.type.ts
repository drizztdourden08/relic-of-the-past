/* @layer shared-types @kind types */
import type { Container, PackFileProblem } from '@rotp/hub-contracts';
import type { HudIssue } from '@rotp/hud';
import type { HudPackProblem, SpritePackProblem } from '@rotp/packs';

interface FailedHudPack {
  container: 'rhud';
  file: string;
  problem: HudPackProblem | 'unknown';
  detail: string;
  issue: HudIssue | null;
}

interface FailedSpritePack {
  container: 'rspr';
  file: string;
  problem: SpritePackProblem | 'unknown';
  detail: string;
}

interface FailedPackFile {
  container: Exclude<Container, 'rhud' | 'rspr'>;
  file: string;
  problem: PackFileProblem;
}

type FailedDocument = FailedHudPack | FailedSpritePack | FailedPackFile;

interface OpenedModFile {
  name: string;
  bytes: Uint8Array | null;
}

interface DocumentsInvokeContract {
  'documents:takeFailed': () => Promise<FailedDocument[]>;
  'documents:takeOpenedMods': () => Promise<OpenedModFile[]>;
}

export type { DocumentsInvokeContract, FailedDocument, FailedSpritePack, OpenedModFile };
