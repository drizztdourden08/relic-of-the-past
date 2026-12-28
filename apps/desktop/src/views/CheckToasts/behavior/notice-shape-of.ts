/* @layer renderer-components @kind logic */
import type { NoticePart, OnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import type { NoticeShape } from './localize-notice.type';

const tokenOf = ({ tone }: NoticePart, named: ReadonlyMap<string, NoticePart>): string => {
  if (tone === 'player') return named.has('player') ? 'other' : 'player';
  return 'item';
};

const noticeShapeOf = ({ parts }: OnlineNotice): NoticeShape | undefined => {
  const named = new Map<string, NoticePart>();
  let line = '';
  for (const part of parts) {
    if (part.tone === undefined) {
      line += part.text;
      continue;
    }
    const token = tokenOf(part, named);
    if (named.has(token)) return undefined;
    named.set(token, part);
    line += `{${token}}`;
  }
  return { line, named };
};

export { noticeShapeOf };
