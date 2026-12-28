/* @layer renderer-hud @kind logic */
import type { TitleProgress } from '@rotp/game-data';
import { DEFAULT_PROGRESS, mostAdvancedSave } from '@rotp/game-data';
import * as savesStore from '@app/storage/saves-store';
import { SRAM_READER } from '../TitleView.constants';

const readTitleProgress = async (profileId: string): Promise<TitleProgress> => {
  const buf = await savesStore.readSram(profileId);
  return buf ? mostAdvancedSave(new Uint8Array(buf), SRAM_READER) : DEFAULT_PROGRESS;
};

export { readTitleProgress };
