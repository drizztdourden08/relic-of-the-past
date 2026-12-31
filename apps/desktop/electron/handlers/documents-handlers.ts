/* @layer electron-main @kind logic */
import { handle } from '@drizztdourden08/brock-electron/main';
import type { HandlerGroup } from '@drizztdourden08/brock-electron/main';
import { failedDocuments } from '../documents/failed-documents';
import { openDocument } from '../documents/open-document';
import { openedMods } from '../documents/opened-mods';

const documentsHandlers: HandlerGroup = {
  id: 'documents',
  register: ({ onOpen }) => {
    onOpen(openDocument);
    handle('documents:takeFailed', () => failedDocuments.take());
    handle('documents:takeOpenedMods', () => openedMods.take());
  },
};

export { documentsHandlers };
