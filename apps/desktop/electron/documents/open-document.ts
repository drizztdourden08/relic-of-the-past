/* @layer electron-main @kind logic */
import type { OpenRequest } from '@drizztdourden08/brock-core/types';
import { RMOD_EXTENSION } from '@rotp/mods';
import { importOpenedDocument } from './import-document';
import type { OpenedContainer } from './import-document.type';
import { OPENED_CONTAINERS } from './open-document.constants';
import { openedMods } from './opened-mods';

const isOpenedContainer = (ext: string): ext is OpenedContainer => (OPENED_CONTAINERS as readonly string[]).includes(ext);

const openDocument = (request: OpenRequest): void => {
  if (request.kind === 'file' && request.ext === RMOD_EXTENSION) openedMods.add(request.path);
  if (request.kind === 'file' && isOpenedContainer(request.ext)) importOpenedDocument(request.path, request.ext);
};

export { openDocument };
