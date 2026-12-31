/* @layer packages @kind logic */
import { fileOfLines } from '../../lines/file-of-lines';
import { jsonOf } from '../../manifest/json-of';
import { BASE_LANGUAGE } from '../../text/mod-text.constants';
import { textIn } from '../json/text-in';
import type { ModFileMap } from '../mod-finding.type';

const lineKeys = (files: ModFileMap): string[] => {
  const read = jsonOf(textIn(files, fileOfLines(BASE_LANGUAGE)) ?? '{}');
  return 'value' in read && typeof read.value === 'object' && read.value !== null ? Object.keys(read.value) : [];
};

export { lineKeys };
