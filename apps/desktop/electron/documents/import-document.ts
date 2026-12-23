/* @layer electron-main @kind logic */
import { readFile, stat } from 'fs/promises';
import { basename } from 'path';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { CONTAINER_KIND, PackFileError, STORE_LIMITS } from '@rotp/hub-contracts';
import { HudPackError, selectInstaller, unreadableFile } from '@rotp/packs';
import { recompileAllAssets } from '../assets/compile-rom-assets';
import { createNodeFileStore } from '../lib/node-file-store';
import { mainText } from '../lib/main-text';
import { logToRenderer } from '../lib/renderer-log';
import { failedDocumentOf } from './failed-document-of';
import { failedDocuments } from './failed-documents';
import type { OpenedContainer } from './import-document.type';

const files = createNodeFileStore();

const tooLarge = (container: OpenedContainer): Error =>
  (container === 'rhud' ? new HudPackError('too-large') : new PackFileError('too-large', mainText(msg('main:documents.tooLarge'))));

const failRead = (err: unknown): never => { throw unreadableFile(err); };

const importDocument = async (path: string, container: OpenedContainer): Promise<void> => {
  const { size } = await stat(path).catch(failRead);
  if (size > STORE_LIMITS.packBytes[CONTAINER_KIND[container]]) throw tooLarge(container);
  const bytes = new Uint8Array(await readFile(path).catch(failRead));
  const { installedName } = await selectInstaller(container).install(bytes, files, () => undefined);
  if (container === 'rlang') await recompileAllAssets();
  logToRenderer('app', 'info', `Imported ${basename(path)} as "${installedName}"`);
};

const importOpenedDocument = (path: string, container: OpenedContainer): void => {
  importDocument(path, container).catch((err: unknown) => {
    const message = err instanceof Error ? err.message : String(err);
    logToRenderer('error', 'error', `Could not import ${basename(path)}: ${message}`);
    failedDocuments.report(failedDocumentOf(err, container, basename(path)));
  });
};

export { importOpenedDocument };
