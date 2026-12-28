/* @layer electron-main @kind logic */
import { HudPackError, SpritePackError, packFileProblemOf } from '@rotp/packs';
import type { FailedDocument, FailedSpritePack } from '@app/ipc';
import type { OpenedContainer } from './import-document.type';

const failedSpritePackOf = (err: unknown, file: string): FailedSpritePack => ({
  container: 'rspr',
  file,
  ...(err instanceof SpritePackError ? { problem: err.problem, detail: err.detail } : { problem: 'unknown', detail: '' }),
});

const failedDocumentOf = (err: unknown, container: OpenedContainer, file: string): FailedDocument => {
  if (container === 'rspr') return failedSpritePackOf(err, file);
  if (container !== 'rhud') return { container, file, problem: packFileProblemOf(err) };
  return err instanceof HudPackError
    ? { container, file, problem: err.problem, detail: err.detail, issue: err.issue }
    : { container, file, problem: 'unknown', detail: '', issue: null };
};

export { failedDocumentOf };
