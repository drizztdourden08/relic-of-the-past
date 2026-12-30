/* @layer renderer-components @kind logic */
import type { HudMenu, HudMenuLayoutInput } from '@rotp/hud';
import { sampleFilesData } from '@app/file-select';
import type { MenuShot } from './menu-preview.type';
import { pageIdAt } from './page-id-at';
import { pageTrail } from './page-trail';
import { shootMenu } from './shoot-menu';

const shootFiles = (files: HudMenu, rootKey: string, input: HudMenuLayoutInput): MenuShot => {
  const page = pageIdAt(files.pages, pageTrail(rootKey)) ?? files.start;
  return shootMenu(files, rootKey, { ...input, data: sampleFilesData(page, input.size, input.data.numbers) });
};

export { shootFiles };
