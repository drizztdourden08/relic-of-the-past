/* @layer packages @kind logic */
import { jsonOf } from '../../manifest/json-of';
import type { CheckInput } from '../check-input.type';
import { textIn } from '../json/text-in';
import type { TextFile } from './texts-in.type';

const textsIn = ({ manifest, files }: CheckInput): TextFile[] => manifest.texts.flatMap((language) => {
  const file = `texts/${language}.json`;
  const text = textIn(files, file);
  const read = text === null ? null : jsonOf(text);
  if (text === null || read === null || 'detail' in read) return [];
  const isMap = typeof read.value === 'object' && read.value !== null && !Array.isArray(read.value);
  return [{ language, file, text, values: isMap ? read.value as Record<string, unknown> : null }];
});

export { textsIn };
