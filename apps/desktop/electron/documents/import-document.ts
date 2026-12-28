/* @layer electron-main @kind logic */
import { readFile, stat } from 'fs/promises';
import { basename } from 'path';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { CONTAINER_KIND, PackFileError, STORE_LIMITS } from '@rotp/hub-contracts';
import { HudPackError, SpritePackError, selectInstaller, unreadableFile } from '@rotp/packs';
import { changeLanguages } from '../assets/text-changes';
import { createNodeFileStore } from '../lib/node-file-store';
import { mainText } from '../lib/main-text';
import { logToRenderer } from '../lib/renderer-log';
import { failedDocumentOf } from './failed-document-of';
import { failedDocuments } from './failed-documents';
import type { OpenedContainer } from './import-document.type';

const files = createNodeFileStore();

const tooLarge = (container: OpenedContainer): Error => {
  if (container === 'rhud') return new HudPackError('too-large');
  if (container === 'rspr') return new SpritePackError('too-large');
  return new PackFileError('too-large', mainText(msg('main:documents.tooLarge')));
};

const failRead = (err: unknown): never => { throw unreadableFile(err); };

const importDocument = async (path: string, container: OpenedContainer): Promise<void> => {
  const { size } = await stat(path).catch(failRead);
  if (size > STORE_LIMITS.packBytes[CONTAINER_KIND[container]]) throw tooLarge(container);
  const bytes = new Uint8Array(await readFile(path).catch(failRead));
  const install = () => selectInstaller(container).install(bytes, files, () => undefined);
  const { installedName } = await (container === 'rlang' ? changeLanguages(install) : install());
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
