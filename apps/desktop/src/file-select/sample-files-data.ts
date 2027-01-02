/* @layer renderer-hud @kind logic */
import { encodePlayerName } from '@rotp/game-core';
import type { HudMenuData, Size } from '@rotp/hud';
import type { FilesPageId } from './file-select.type';
import { filesMenuData } from './files-menu-data';
import { KEEP_CURSOR, KEYBOARD_BOX, NO_FILE, SAMPLE_FRAME, SAMPLE_HEARTS, SAMPLE_LINES, SAMPLE_NAMES, SAMPLE_PICTURES } from './sample-files.constants';
import { sampleNameGrid } from './sample-name-grid';
import { PAGES } from './sample-files-data.constants';

const isPage = (id: string | undefined): id is FilesPageId => id !== undefined && PAGES.has(id);

const sampleFilesData = (pageId: string | undefined, size: Size, scope: Readonly<Record<string, number>>): HudMenuData => {
  const page = isPage(pageId) ? pageId : 'files';
  const files = [...SAMPLE_NAMES.map((name, k) => ({
    ...NO_FILE, isUsed: true, hearts: SAMPLE_HEARTS[k] ?? 0, name: encodePlayerName(name) ?? [],
  })), NO_FILE];
  const cursor = page.endsWith('question') ? KEEP_CURSOR : 0;
  return filesMenuData({
    page,
    frame: {
      ...SAMPLE_FRAME, cursor, files, box: page === 'keyboard' ? KEYBOARD_BOX : SAMPLE_FRAME.box,
      startPlaces: SAMPLE_LINES[page] ?? SAMPLE_FRAME.startPlaces,
    },
    grid: page === 'name' || page === 'keyboard' ? sampleNameGrid() : null,
    pictures: SAMPLE_PICTURES, language: null,
  }, size, scope);
};

export { sampleFilesData };
