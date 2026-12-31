/* @layer packages @kind logic */
import type { CheckInput } from '../check-input.type';
import type { ModFinding } from '../mod-finding.type';
import { PICTURE_BYTES, PICTURE_MARKS } from './picture-findings.constants';

const pictureFindings = ({ manifest: { picture }, files }: CheckInput): ModFinding[] => {
  const bytes = picture === undefined ? undefined : files.get(picture);
  if (picture === undefined || bytes === undefined) return [];
  if (bytes.length > PICTURE_BYTES) return [{ level: 'error', file: picture, problem: { kind: 'too-large', detail: picture } }];
  const ending = picture.slice(picture.lastIndexOf('.') + 1);
  return PICTURE_MARKS[ending]?.(bytes) === true ? [] : [{ level: 'error', file: picture, problem: { kind: 'bad-picture', detail: ending } }];
};

export { pictureFindings };
