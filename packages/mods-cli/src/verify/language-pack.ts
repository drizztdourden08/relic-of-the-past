/* @layer packages @kind logic */
import JSZip from 'jszip';
import { HEADER } from './language-pack.constants';

const languagePack = (): Promise<Uint8Array> => {
  const zip = new JSZip();
  zip.file('set.json', JSON.stringify(HEADER));
  zip.file('dialogue.json', JSON.stringify([]));
  return zip.generateAsync({ type: 'uint8array' });
};

export { languagePack };
