/* @layer bridge-wasm @kind logic */
import { findDatAsset, unpackPackedBytes } from '@rotp/asset-extraction';

const datHasLanguage = (dat: Uint8Array, code: string): boolean => {
  try {
    const map = findDatAsset(dat, 'kDialogueMap');
    if (!map) return false;
    const decoder = new TextDecoder();
    return unpackPackedBytes(map).some((entry) => {
      const [codeBytes] = unpackPackedBytes(entry);
      return codeBytes !== undefined && decoder.decode(codeBytes) === code;
    });
  } catch {
    return false;
  }
};

export { datHasLanguage };
