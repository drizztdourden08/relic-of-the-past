/* @layer shared-storage @kind logic */
import JSZip from 'jszip';
import { BXEL_ENTRIES, BXEL_LIMITS } from './bxel.constants';
import type { ReadBxel, ReadFrame, ReadSprite, ReadSwatch } from './bxel.type';
import { looseJson } from './loose-json';

const { field, list, text, values, whole } = looseJson;

const frameOf = (value: unknown): ReadFrame => ({ id: text(field(value, 'id')), spriteId: text(field(value, 'spriteId')) || null });

const spriteOf = (value: unknown): ReadSprite => ({
  id: text(field(value, 'id')),
  width: whole(field(value, 'width')),
  height: whole(field(value, 'height')),
  cels: list(field(value, 'layers'))
    .filter((layer) => field(layer, 'visible') !== false)
    .flatMap((layer) => values(field(layer, 'cels')).map(text)),
});

const swatchOf = (value: unknown): ReadSwatch => ({ id: text(field(value, 'id')), rgb: text(field(value, 'rgb')).toLowerCase() || null });

const readBxelFile = async (bytes: Uint8Array): Promise<ReadBxel | null> => {
  if (bytes.length > BXEL_LIMITS.fileBytes) return null;
  try {
    const zip = await JSZip.loadAsync(bytes);
    if (Object.keys(zip.files).length > BXEL_LIMITS.entries) return null;
    const document: unknown = JSON.parse(await zip.file(BXEL_ENTRIES.document)?.async('string') ?? 'null');
    const frames = list(field(field(document, 'animation'), 'frames')).map(frameOf);
    if (frames.length === 0) return null;
    return {
      frames,
      sprites: list(field(document, 'sprites')).map(spriteOf),
      swatches: list(field(field(document, 'palette'), 'slots')).map(swatchOf),
      celOf: async (id) => await zip.file(`${BXEL_ENTRIES.cels}${id}.idx`)?.async('uint8array') ?? null,
    };
  } catch {
    return null;
  }
};

export { readBxelFile };
