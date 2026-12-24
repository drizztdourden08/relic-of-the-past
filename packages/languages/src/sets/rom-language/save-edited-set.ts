/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { ScreenPayload } from '@rotp/asset-extraction';
import type { LanguageSet } from '../../messages';
import { readScreens } from '../read/read-screens';
import { saveSet } from '../write';
import { isReadFromRom } from './is-read-from-rom';

const screensOfRomReader = async (files: FileStore, { id, origin }: LanguageSet): Promise<ScreenPayload | undefined> =>
  origin === 'rom' && await isReadFromRom(files, id) ? readScreens(files, id) : undefined;

const saveEditedSet = async (files: FileStore, edited: LanguageSet): Promise<void> => {
  const screens = await screensOfRomReader(files, edited) ?? edited.screens;
  await saveSet(files, screens ? { ...edited, screens } : edited);
};

export { saveEditedSet };
