/* @layer renderer-lib @kind logic */
import { assets, roms } from '@rotp/roms';
import { platformFiles } from '../platform-files';

const changeText = async <Result>(change: () => Promise<Result>, romFiles?: readonly string[]): Promise<Result> => {
  const files = platformFiles();
  return assets.changeText(files, romFiles ?? await roms.listRoms(files), change);
};

export { changeText };
