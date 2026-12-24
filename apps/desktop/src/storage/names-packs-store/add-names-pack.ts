/* @layer renderer-lib @kind logic */
import { pickFreePackId } from '@rotp/languages';
import type { NamePack } from '@rotp/languages';
import { platformFiles } from '../platform-files';
import { COPY_TITLE_ROOM } from './names-packs-store.constants';
import { writeNamesPack } from './write-names-pack';

const titleFor = ({ id: wanted, title }: NamePack, id: string): string => {
  const number = id.startsWith(`${wanted}-`) ? id.slice(wanted.length + 1) : '';
  return number === '' ? title : `${title.slice(0, COPY_TITLE_ROOM)} (${number})`;
};

const addNamesPack = async (pack: NamePack, license = ''): Promise<string> => {
  const id = await pickFreePackId(platformFiles(), pack.id);
  await writeNamesPack({ ...pack, id, title: titleFor(pack, id) }, license);
  return id;
};

export { addNamesPack };
