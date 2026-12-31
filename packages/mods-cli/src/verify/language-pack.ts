/* @layer packages @kind logic */
import JSZip from 'jszip';

const HEADER = { id: 'trial', name: 'Trial', base: 'us', origin: 'custom', version: 1, format: 3 };

const languagePack = (): Promise<Uint8Array> => {
  const zip = new JSZip();
  zip.file('set.json', JSON.stringify(HEADER));
  zip.file('dialogue.json', JSON.stringify([]));
  return zip.generateAsync({ type: 'uint8array' });
};

export { languagePack };
