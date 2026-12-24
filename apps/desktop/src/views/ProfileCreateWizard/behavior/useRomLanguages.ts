/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import { getRomLanguage } from '@app/storage/roms-store';
import type { RomLanguages } from '../ProfileCreateWizard.type';
import { FILE_SEPARATOR } from './rom-languages.constants';

const useRomLanguages = (roms: readonly RomDisplayInfo[]): RomLanguages => {
  const [romLanguages, setRomLanguages] = useState<RomLanguages>(() => new Map());
  const fileKey = roms.map((rom) => rom.romFile).join(FILE_SEPARATOR);

  useEffect(() => {
    let live = true;
    const romFiles = fileKey.split(FILE_SEPARATOR).filter((romFile) => romFile !== '');
    const readAll = romFiles.map(async (romFile) => [romFile, await getRomLanguage(romFile)] as const);
    void Promise.all(readAll).then((entries) => { if (live) setRomLanguages(new Map(entries)); });
    return () => { live = false; };
  }, [fileKey]);

  return romLanguages;
};

export { useRomLanguages };
