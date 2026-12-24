/* @layer electron-main @kind logic */
import { assets } from '@rotp/roms';
import { romsUsingPack } from '@app/profiles/storage/roms-using-pack';
import { createNodeFileStore } from '../../lib/node-file-store';
import { announceMarks } from './announce-marks';

const changePackUsers = async <Result>(packId: string, change: () => Promise<Result>): Promise<Result> => {
  const files = createNodeFileStore();
  const result = await assets.changeText(files, await romsUsingPack(files, packId), change);
  announceMarks();
  return result;
};

export { changePackUsers };
