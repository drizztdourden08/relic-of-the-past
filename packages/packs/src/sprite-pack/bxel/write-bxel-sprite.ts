/* @layer shared-storage @kind logic */
import JSZip from 'jszip';
import { crc32 } from '../png/crc32';
import { bxelDocument } from './bxel-document';
import { bxelName } from './bxel-name';
import { BXEL_ENTRIES, BXEL_FILE_EXTENSION, BXEL_FORMAT_VERSION, BXEL_MIMETYPE, BXEL_WRITER } from './bxel.constants';
import type { BxelEntries, BxelSent, BxelSprite } from './bxel.type';

const HEX = 16;

const CRC_DIGITS = 8;

const manifestOf = (assetId: string, name: string, entries: BxelEntries) => ({
  format: 'bxel',
  kind: 'animation',
  formatVersion: BXEL_FORMAT_VERSION,
  minReaderVersion: BXEL_FORMAT_VERSION,
  writer: BXEL_WRITER,
  savedAt: new Date().toISOString(),
  assetId,
  name,
  document: BXEL_ENTRIES.document,
  preview: null,
  links: [],
  entries: Object.entries(entries).map(([path, bytes]) => ({
    path, length: bytes.length, crc32: crc32(bytes).toString(HEX).padStart(CRC_DIGITS, '0'),
  })),
});

const writeBxelSprite = async (sprite: BxelSprite): Promise<BxelSent> => {
  const name = bxelName(sprite.target.name);
  const fileName = `${name}${BXEL_FILE_EXTENSION}`;
  const { document, cels, pictures, palettes } = bxelDocument(sprite, name);
  const entries: BxelEntries = { [BXEL_ENTRIES.document]: new TextEncoder().encode(JSON.stringify(document)), ...cels };

  const zip = new JSZip();
  const options = { createFolders: false };
  zip.file(BXEL_ENTRIES.mimetype, BXEL_MIMETYPE, { ...options, compression: 'STORE' });
  zip.file(BXEL_ENTRIES.manifest, JSON.stringify(manifestOf(document.animation.id, name, entries)), options);
  Object.entries(entries).forEach(([path, bytes]) => { zip.file(path, bytes, options); });
  const bytes = await zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });
  return { bytes, fileName, link: { target: sprite.target.id, fileName, pictures, palettes } };
};

export { writeBxelSprite };
