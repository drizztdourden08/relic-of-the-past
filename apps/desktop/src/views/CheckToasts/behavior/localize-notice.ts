/* @layer renderer-components @kind logic */
import type { NoticePart, OnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import { localizeSentences } from './localize-sentences';
import { NAME_MARK } from './notice-rule.constants';
import { noticeShapeOf } from './notice-shape-of';
import { NOTICE_RULES } from './notice-rules.constants';
import type { NoticeShape, ResolveText } from './localize-notice.type';

const partsOf = (line: string, named: NoticeShape['named']): NoticePart[] =>
  line.split(NAME_MARK)
    .map((piece, index) => (index % 2 === 1 ? named.get(piece) : undefined) ?? { text: piece })
    .filter((part) => part.text !== '');

const localizeNotice = (notice: OnlineNotice, text: ResolveText): OnlineNotice => {
  const shape = noticeShapeOf(notice);
  const line = shape && localizeSentences(shape.line, NOTICE_RULES[notice.kind], text);
  if (shape === undefined || line === undefined) return notice;
  const parts = partsOf(line, shape.named);
  return { ...notice, parts, text: parts.map((part) => part.text).join('') };
};

export { localizeNotice };
