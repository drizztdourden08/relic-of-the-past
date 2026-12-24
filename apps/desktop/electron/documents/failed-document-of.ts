/* @layer electron-main @kind logic */
import { HudPackError, packFileProblemOf } from '@rotp/packs';
import type { FailedDocument } from '@app/ipc';
import type { OpenedContainer } from './import-document.type';

const failedDocumentOf = (err: unknown, container: OpenedContainer, file: string): FailedDocument => {
  if (container !== 'rhud') return { container, file, problem: packFileProblemOf(err) };
  return err instanceof HudPackError
    ? { container, file, problem: err.problem, detail: err.detail, issue: err.issue }
    : { container, file, problem: 'unknown', detail: '', issue: null };
};

export { failedDocumentOf };
