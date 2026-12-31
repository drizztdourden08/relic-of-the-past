/* @layer packages @kind logic */
import { decodePng } from '@rotp/packs';
import { jsonOf } from '../manifest/json-of';
import { MOST_COLOURS, PICTURE_BYTES } from '../people/mod-people.constants';
import { ModReadError } from '../read/mod-read-error';
import { readModBytes } from '../read/read-mod-bytes';
import { readModFile } from '../read/read-mod-file';
import type { ModFiles, ModLines } from '../read/read-mod.type';
import { BASE_LANGUAGE } from '../text/mod-text.constants';
import { fileOfItem } from './file-of-item';
import { itemPicture } from './item-picture';
import { itemSchema } from './item-schema';
import type { ItemFile, ModItem, ModItems } from './mod-item.type';
import { ITEM_FILE_BYTES, ITEM_PIXELS } from './mod-items.constants';
import { pictureOfItem } from './picture-of-item';

const itemIn = (file: string, text: string, lines: ModLines): ItemFile => {
  const json = jsonOf(text);
  if ('detail' in json) throw new ModReadError({ kind: 'not-json', detail: `${file}: ${json.detail}` });
  const read = itemSchema.safeParse(json.value);
  if (!read.success) {
    const [issue] = read.error.issues;
    throw new ModReadError({ kind: 'bad-person', file, detail: [...(issue?.path ?? []), issue?.message ?? ''].join(' ') });
  }
  if (!Object.hasOwn(lines[BASE_LANGUAGE] ?? {}, read.data.says)) throw new ModReadError({ kind: 'person-line', file, line: read.data.says });
  return read.data;
};

const pictureIn = async (file: string, bytes: Uint8Array): Promise<ModItem['picture']> => {
  const picture = await decodePng(bytes, { width: ITEM_PIXELS, height: ITEM_PIXELS });
  if (picture?.width !== ITEM_PIXELS || picture.height !== ITEM_PIXELS) throw new ModReadError({ kind: 'person-size', file, size: `${ITEM_PIXELS} x ${ITEM_PIXELS}` });
  const drawn = itemPicture(picture);
  if (drawn.colours.length > MOST_COLOURS) throw new ModReadError({ kind: 'person-colours', file, count: drawn.colours.length });
  return drawn;
};

const readModItems = async (files: ModFiles, id: string, { names, lines }: { names: readonly string[]; lines: ModLines }): Promise<ModItems> => {
  const read = async (name: string): Promise<[string, ModItem]> => {
    const file = fileOfItem(name), image = pictureOfItem(name);
    const item = itemIn(file, await readModFile(files, id, file, ITEM_FILE_BYTES), lines);
    return [name, { ...item, picture: await pictureIn(image, await readModBytes(files, id, image, PICTURE_BYTES)) }];
  };
  return Object.fromEntries(await Promise.all(names.map(read)));
};

export { readModItems };
