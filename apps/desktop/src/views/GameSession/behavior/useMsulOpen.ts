/* @layer renderer-appshell @kind hook */
import { useCallback } from 'react';
import type { OpenRequest } from '@drizztdourden08/brock-core';
import { requireHostApi, useAppOpen } from '@drizztdourden08/brock-react';
import type { PackFileProblem } from '@rotp/hub-contracts';
import { packFileProblemOf, unreadableFile } from '@rotp/packs';
import { installMsulFile } from '@app/storage/msu-store';
import { log } from '@app/log-bus';
import { useFailedDocumentToast } from './useFailedDocumentToast';

const fileNameOf = (filePath: string): string => filePath.split(/[\\/]/).pop() ?? '';

const stemOf = (filePath: string): string => fileNameOf(filePath).replace(/\.msul$/i, '');

const readPack = (filePath: string): Promise<ArrayBuffer> =>
  requireHostApi().readMsulFile(filePath).catch((err: unknown) => { throw unreadableFile(err); });

const importPack = async (filePath: string, onFailed: (problem: PackFileProblem) => void): Promise<void> => {
  log.app(`[MSU] Opening pack file ${filePath}`);
  try {
    const buffer = await readPack(filePath);
    const result = await installMsulFile(new Uint8Array(buffer), stemOf(filePath));
    log.app(`[MSU] Imported "${result.pack}" with ${result.fileCount} files and ${result.trackCount} slots`);
  } catch (err) {
    log.error(`[MSU] Could not import that pack: ${err instanceof Error ? err.message : String(err)}`);
    onFailed(packFileProblemOf(err));
  }
};

const useMsulOpen = (): void => {
  const showFailed = useFailedDocumentToast();
  const handleOpen = useCallback((request: OpenRequest) => {
    if (request.kind !== 'file' || request.ext !== 'msul') return;
    const file = fileNameOf(request.path);
    void importPack(request.path, (problem) => showFailed({ container: 'msul', file, problem }));
  }, [showFailed]);
  useAppOpen(handleOpen);
};

export { useMsulOpen };
