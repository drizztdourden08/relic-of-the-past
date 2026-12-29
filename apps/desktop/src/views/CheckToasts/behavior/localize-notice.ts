/* @layer renderer-components @kind logic */
import { partsOfNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import type { NoticePart, OnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import { NEUTRAL_LINE_OF } from '../CheckToasts.constants';
import { localizeLine } from './localize-line';
import type { NoticeReader } from './localize-notice.type';

const isPlayer = ({ tone }: NoticePart): boolean => tone === 'player';

const partsShown = (notice: OnlineNotice, { text, streaming }: NoticeReader): readonly NoticePart[] => {
  const neutral = streaming ? NEUTRAL_LINE_OF[notice.kind] : undefined;
  const isOwnDeath = notice.kind === 'deathLink' && !notice.parts.some(isPlayer);
  if (neutral !== undefined && !isOwnDeath) return [{ text: text({ key: neutral }) }];
  return partsOfNotice({ ...notice, lines: notice.lines.map((line) => localizeLine(line, streaming)) }, text);
};

const localizeNotice = (notice: OnlineNotice, reader: NoticeReader): OnlineNotice => {
  const parts = partsShown(notice, reader);
  return { kind: notice.kind, lines: [], text: parts.map((part) => part.text).join(''), parts };
};

export { localizeNotice };
