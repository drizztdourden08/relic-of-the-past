/* @layer renderer-components @kind logic */
import { ZELDA3_SHA1 } from '@rotp/asset-extraction/rom-release';
import { ROM_HASH_SHOWN } from '../RunCardDialog.constants';

const romLabel = (romSha1: string): string => {
  const release = ZELDA3_SHA1[romSha1.toUpperCase()];
  if (release === undefined) return romSha1.slice(0, ROM_HASH_SHOWN);
  return `${release.language.toUpperCase()} 1.${release.revision}`;
};

export { romLabel };
