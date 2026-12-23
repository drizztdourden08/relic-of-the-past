/* @layer electron-main @kind logic */
import { writeFile, access } from 'fs/promises';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { compileResources } from '@rotp/asset-extraction/buffer';
import { loadRom } from '@rotp/asset-extraction/node';
import { getUserDataPath } from '@drizztdourden08/brock-electron/main';
import { datName } from '@rotp/roms';
import { mainText } from '../../lib/main-text';
import { logToRenderer } from '../../lib/renderer-log';
import { loadCompiledLanguages } from '../load-compiled-languages';
import { errMessage } from '../../lib/result';
import type { CompileResult } from './compile-rom-assets.type';

const compileRomAssets = async (romFile: string): Promise<CompileResult> => {
  const localRomPath = getUserDataPath('roms', romFile);
  try {
    await access(localRomPath);
  } catch {
    return { success: false, error: mainText(msg('main:assets.romNotFound', { file: romFile })) };
  }

  try {
    const rom = loadRom(localRomPath);
    const baked = await loadCompiledLanguages(rom, romFile);
    const { extraLanguages } = baked;
    logToRenderer('core', 'info', `ROM loaded: ${rom.language} (${rom.description})`);
    if (extraLanguages.length > 0) {
      logToRenderer('app', 'info', `Baking ${extraLanguages.length} language set(s): ${extraLanguages.map((e) => e.code).join(', ')}`);
    }
    const dat = compileResources(rom, baked);
    const assetFile = datName(romFile);
    await writeFile(getUserDataPath('assets', assetFile), dat);
    logToRenderer('app', 'info', `Assets cached as ${assetFile} (${(dat.length / 1024).toFixed(0)} KB)`);
    return { success: true };
  } catch (err) {
    const msg = errMessage(err);
    logToRenderer('error', 'error', `Asset compilation failed: ${msg}`);
    return { success: false, error: msg };
  }
};

export { compileRomAssets };
