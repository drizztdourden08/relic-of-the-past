/* @layer electron-main @kind logic */
import { assets, roms } from '@rotp/roms';
import { createNodeFileStore } from '../../lib/node-file-store';
import { announceMarks } from './announce-marks';

const changeLanguages = async <Result>(change: () => Promise<Result>): Promise<Result> => {
  const files = createNodeFileStore();
  const result = await assets.changeText(files, await roms.listRoms(files), change);
  announceMarks();
  return result;
};

export { changeLanguages };
