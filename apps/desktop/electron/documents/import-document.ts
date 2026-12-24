/* @layer electron-main @kind logic */
import { readFile, stat } from 'fs/promises';
import { basename } from 'path';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { CONTAINER_KIND, STORE_LIMITS } from '@rotp/hub-contracts';
import { selectInstaller } from '@rotp/packs';
import { changeLanguages } from '../assets/text-changes';
import { createNodeFileStore } from '../lib/node-file-store';
import { mainText } from '../lib/main-text';
import { logToRenderer } from '../lib/renderer-log';
import type { OpenedContainer } from './import-document.type';

const files = createNodeFileStore();

const importDocument = async (path: string, container: OpenedContainer): Promise<void> => {
  const { size } = await stat(path);
  if (size > STORE_LIMITS.packBytes[CONTAINER_KIND[container]]) throw new Error(mainText(msg('main:documents.tooLarge')));
  const bytes = new Uint8Array(await readFile(path));
  const install = () => selectInstaller(container).install(bytes, files, () => undefined);
  const { installedName } = await (container === 'rlang' ? changeLanguages(install) : install());
  logToRenderer('app', 'info', `Imported ${basename(path)} as "${installedName}"`);
};

const importOpenedDocument = (path: string, container: OpenedContainer): void => {
  importDocument(path, container).catch((err: unknown) => {
    const message = err instanceof Error ? err.message : String(err);
    logToRenderer('error', 'error', `Could not import ${basename(path)}: ${message}`);
  });
};

export { importOpenedDocument };
