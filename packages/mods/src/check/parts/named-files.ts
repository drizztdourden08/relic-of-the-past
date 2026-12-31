/* @layer packages @kind logic */
import { fileOfLines } from '../../lines/file-of-lines';
import { fileOfRoom } from '../../rooms/file-of-room';
import type { ModManifest } from '../../manifest/mod-manifest.type';
import type { NamedFile } from './named-files.type';

const optional = (field: string, file: string | undefined): NamedFile[] => (file === undefined ? [] : [{ field, file }]);

const namedFiles = ({ app, rules, picture, texts, lines, rooms, adds }: ModManifest): NamedFile[] => [
  ...optional('app', app),
  ...optional('rules', rules),
  ...optional('picture', picture),
  ...adds.pages.map(({ script }, at) => ({ field: `adds.pages.${at}.script`, file: script })),
  ...adds.hud.map(({ file }, at) => ({ field: `adds.hud.${at}.file`, file })),
  ...adds.content.map(({ file }, at) => ({ field: `adds.content.${at}.file`, file })),
  ...texts.map((language, at) => ({ field: `texts.${at}`, file: `texts/${language}.json` })),
  ...lines.map((language, at) => ({ field: `lines.${at}`, file: fileOfLines(language) })),
  ...rooms.map((name, at) => ({ field: `rooms.${at}`, file: fileOfRoom(name) })),
];

export { namedFiles };
