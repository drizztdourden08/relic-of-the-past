/* @layer packages @kind logic */
import { decodePng } from '@rotp/packs';
import { jsonOf } from '../manifest/json-of';
import { ModReadError } from '../read/mod-read-error';
import { readModBytes } from '../read/read-mod-bytes';
import { readModFile } from '../read/read-mod-file';
import type { ModFiles, ModLines } from '../read/read-mod.type';
import { BASE_LANGUAGE } from '../text/mod-text.constants';
import { fileOfPerson } from './file-of-person';
import type { ModPeople, ModPerson, PersonFile } from './mod-person.type';
import { MOST_COLOURS, MOST_FRAMES, PERSON_FILE_BYTES, PERSON_HEIGHTS, PERSON_WIDTH, PICTURE_BYTES, WAYS_IN_FILE } from './mod-people.constants';
import { personPicture } from './person-picture';
import { personSchema } from './person-schema';
import { pictureOfPerson } from './picture-of-person';

const personIn = (file: string, text: string, lines: ModLines): PersonFile => {
  const json = jsonOf(text);
  if ('detail' in json) throw new ModReadError({ kind: 'not-json', detail: `${file}: ${json.detail}` });
  const read = personSchema.safeParse(json.value);
  if (!read.success) {
    const [issue] = read.error.issues;
    throw new ModReadError({ kind: 'bad-person', file, detail: [...(issue?.path ?? []), issue?.message ?? ''].join(' ') });
  }
  const { says } = read.data;
  if (says !== undefined && !Object.hasOwn(lines[BASE_LANGUAGE] ?? {}, says)) throw new ModReadError({ kind: 'person-line', file, line: says });
  return read.data;
};

const pictureIn = async (file: string, bytes: Uint8Array, person: PersonFile): Promise<ModPerson['picture']> => {
  const limit = { width: PERSON_WIDTH * MOST_FRAMES, height: Math.max(...PERSON_HEIGHTS) * WAYS_IN_FILE.length };
  const wanted = `${PERSON_WIDTH * person.frames} x ${person.height * (person.turns ? WAYS_IN_FILE.length : 1)}`;
  const picture = await decodePng(bytes, limit);
  if (picture === null || `${picture.width} x ${picture.height}` !== wanted) throw new ModReadError({ kind: 'person-size', file, size: wanted });
  const drawn = personPicture(picture, person);
  if (drawn.colours.length > MOST_COLOURS) throw new ModReadError({ kind: 'person-colours', file, count: drawn.colours.length });
  return drawn;
};

const readModPeople = async (files: ModFiles, id: string, { names, lines }: { names: readonly string[]; lines: ModLines }): Promise<ModPeople> => {
  const read = async (name: string): Promise<[string, ModPerson]> => {
    const file = fileOfPerson(name), image = pictureOfPerson(name);
    const person = personIn(file, await readModFile(files, id, file, PERSON_FILE_BYTES), lines);
    return [name, { ...person, picture: await pictureIn(image, await readModBytes(files, id, image, PICTURE_BYTES), person) }];
  };
  return Object.fromEntries(await Promise.all(names.map(read)));
};

export { readModPeople };
